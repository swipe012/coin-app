const fs = require("fs");
const path = require("path");

const INTERVAL_MS = Number(process.env.WORKER_INTERVAL_MS || 60000);
const DATA_DIR = path.join(process.cwd(), "data");
const POSITIONS_FILE = path.join(DATA_DIR, "positions.json");
const TRADES_FILE = path.join(DATA_DIR, "trades.json");
const SYSTEM_LOGS_FILE = path.join(DATA_DIR, "system-logs.json");

const MARKETS = ["KRW-BTC", "KRW-ETH", "KRW-XRP", "KRW-SOL", "KRW-ONDO", "KRW-SUI"];

const CONFIG = {
  tradingEnabled: process.env.TRADING_ENABLED !== "false",
  dryRun: process.env.UPBIT_DRY_RUN !== "false",
  minBuyScore: Number(process.env.STRATEGY_MIN_BUY_SCORE || 90),
  minBuyRsi: Number(process.env.STRATEGY_MIN_BUY_RSI || 40),
  maxBuyRsi: Number(process.env.STRATEGY_MAX_BUY_RSI || 65),
  reEntryCooldownMs: Number(process.env.RE_ENTRY_COOLDOWN_MS || 30 * 60 * 1000),
  maxEntryCoins: Number(process.env.STRATEGY_MAX_ENTRY_COINS || 3),
  stopLossPercent: Number(process.env.STRATEGY_STOP_LOSS || -2),
  takeProfitPercent: Number(process.env.STRATEGY_TAKE_PROFIT || 7),
  trailingStartPercent: Number(process.env.STRATEGY_TRAILING_START || 3),
  trailingDropPercent: Number(process.env.STRATEGY_TRAILING_DROP || -2),
  fakePumpBlock: process.env.STRATEGY_FAKE_PUMP_BLOCK !== "false",
  buyAmount: Number(process.env.BUY_AMOUNT_KRW || 10000),
};

let running = false;

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
}

function readJson(file, fallback) {
  try {
    ensureDataDir();
    if (!fs.existsSync(file)) return fallback;
    const raw = fs.readFileSync(file, "utf-8");
    return raw.trim() ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(file, data) {
  ensureDataDir();
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

function uid() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function saveSystemLog(level, source, message, data) {
  const logs = readJson(SYSTEM_LOGS_FILE, []);
  logs.push({ id: uid(), time: new Date().toISOString(), level, source, message, data });
  writeJson(SYSTEM_LOGS_FILE, logs.slice(-1000));
}

function saveTradeLog(log) {
  const logs = readJson(TRADES_FILE, []);
  logs.push({ id: uid(), time: new Date().toISOString(), ...log });
  writeJson(TRADES_FILE, logs.slice(-1000));
}

function loadPositions() {
  return readJson(POSITIONS_FILE, []);
}

function savePositions(positions) {
  writeJson(POSITIONS_FILE, positions);
}

function getLastSellTime(market) {
  const logs = readJson(TRADES_FILE, []);
  const sells = logs
    .filter((x) => x.type === "SELL" && x.market === market)
    .sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime());

  if (sells.length === 0) return 0;
  return new Date(sells[0].time).getTime();
}

function isReEntryBlocked(market) {
  const lastSellTime = getLastSellTime(market);
  if (!lastSellTime) return false;
  return Date.now() - lastSellTime < CONFIG.reEntryCooldownMs;
}

function ema(values, period) {
  if (values.length < period) return values.at(-1) || 0;
  const k = 2 / (period + 1);
  let e = values[0];
  for (const v of values) e = v * k + e * (1 - k);
  return e;
}

function rsi(values, period = 14) {
  if (values.length <= period) return 50;
  let gains = 0;
  let losses = 0;
  const slice = values.slice(-period - 1);
  for (let i = 1; i < slice.length; i++) {
    const diff = slice[i] - slice[i - 1];
    if (diff >= 0) gains += diff;
    else losses -= diff;
  }
  if (losses === 0) return 100;
  const rs = gains / losses;
  return 100 - 100 / (1 + rs);
}

function macd(values) {
  const fast = ema(values.slice(-50), 12);
  const slow = ema(values.slice(-50), 26);
  return fast - slow;
}

async function fetchJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url} 실패: ${res.status}`);
  return res.json();
}

async function fetchTicker(markets) {
  return fetchJson(`https://api.upbit.com/v1/ticker?markets=${markets.join(",")}`);
}

async function fetchCandles(market) {
  const candles = await fetchJson(
    `https://api.upbit.com/v1/candles/minutes/1?market=${market}&count=100`
  );
  const reversed = candles.slice().reverse();
  return {
    closes: reversed.map((x) => x.trade_price),
    volumes: reversed.map((x) => x.candle_acc_trade_volume),
  };
}

async function fetchTradePower(market) {
  try {
    const trades = await fetchJson(
      `https://api.upbit.com/v1/trades/ticks?market=${market}&count=80`
    );

    let buyVolume = 0;
    let sellVolume = 0;

    for (const trade of trades) {
      if (trade.ask_bid === "BID") {
        buyVolume += trade.trade_volume || 0;
      } else if (trade.ask_bid === "ASK") {
        sellVolume += trade.trade_volume || 0;
      }
    }

    if (sellVolume <= 0) return 999;

    return Number(((buyVolume / sellVolume) * 100).toFixed(2));
  } catch (error) {
    console.error("[WORKER] 체결강도 조회 실패", market, error.message);
    return 100;
  }
}

function analyzeMarket(ticker, candles, btcChangeRate = 0, tradePower = 100) {
  const closes = candles.closes;
  const volumes = candles.volumes;
  const currentRsi = Number(rsi(closes).toFixed(2));
  const currentMacd = macd(closes);
  const prevMacd = macd(closes.slice(0, -1));
  const recentVolume = volumes.at(-1) || 0;
  const avgVolume = volumes.slice(-20).reduce((a, b) => a + b, 0) / 20;
  const volumeRatio = avgVolume > 0 ? recentVolume / avgVolume : 0;
  const volumeExplosion = volumeRatio > 1.8;

  const tradeMoneyNow = (closes.at(-1) || 0) * recentVolume;
  const tradeMoneyAvg =
    closes
      .slice(-20)
      .map((price, idx) => price * (volumes.slice(-20)[idx] || 0))
      .reduce((a, b) => a + b, 0) / 20;

  const tradeMoneyRatio = tradeMoneyAvg > 0 ? tradeMoneyNow / tradeMoneyAvg : 0;

  const recentChange = ((closes.at(-1) - closes.at(-6)) / closes.at(-6)) * 100;
  const relativeStrength = ticker.signed_change_rate - btcChangeRate;
  const fakePump = recentChange > 3 && !volumeExplosion;

  let score = 0;
  let marketState = "NEUTRAL";
  let signal = "HOLD";
  let reason = "대기";

  if (ticker.signed_change_rate > 0) score += 20;
  if (currentRsi >= CONFIG.minBuyRsi && currentRsi <= CONFIG.maxBuyRsi) score += 30;
  if (currentMacd > prevMacd) score += 25;
  if (volumeExplosion) score += 30;

  // v7: 체결강도 + 거래대금 결합
  // 체결강도만 높고 거래대금이 약한 경우는 가짜 신호일 수 있음
  const strongTradePower = tradePower >= 120;
  const veryStrongTradePower = tradePower >= 150;
  const moneyFlowOk = tradeMoneyRatio >= 1.5;
  const moneyFlowStrong = tradeMoneyRatio >= 2.5;

  if (strongTradePower && moneyFlowOk) score += 15;
  if (veryStrongTradePower && moneyFlowStrong) score += 25;

  if (tradePower <= 90) score -= 20;
  if (tradePower <= 70) score -= 35;

  // 체결강도는 높은데 거래대금이 너무 약하면 감점
  if (tradePower >= 150 && tradeMoneyRatio < 1) score -= 25;

  // v4: 자금 유입 강도
  if (tradeMoneyRatio >= 2) score += 10;
  if (tradeMoneyRatio >= 3) score += 15;
  if (tradeMoneyRatio >= 5) score += 20;

  // v4: BTC 대비 상대강도
  if (ticker.market !== "KRW-BTC" && relativeStrength > 0.005) score += 10;
  if (ticker.market !== "KRW-BTC" && relativeStrength > 0.015) score += 15;
  if (ticker.market !== "KRW-BTC" && relativeStrength < -0.005) score -= 15;

  if (fakePump && CONFIG.fakePumpBlock) score -= 50;

  if (score >= CONFIG.minBuyScore) {
    marketState = "BULL";
    signal = "BUY";
    reason = "Oracle worker 직접 매수 조건 통과";
  } else if (score < 40) {
    marketState = "BEAR";
    signal = "SELL";
    reason = "BEAR 시장 전환 매도";
  }

  return {
    code: ticker.market,
    trade_price: ticker.trade_price,
    volume: ticker.acc_trade_price_24h,
    signal,
    score,
    rsi: currentRsi,
    marketState,
    reason,
    tradePower,
    explain: `AI점수:${score} | RSI:${currentRsi} | 시장:${marketState} | 거래량폭증:${volumeExplosion ? "있음" : "없음"} | 거래대금:${tradeMoneyRatio.toFixed(2)}배 | BTC상대강도:${(relativeStrength * 100).toFixed(2)}% | 체결강도:${tradePower}% | 가짜펌핑:${fakePump ? "있음" : "없음"}`,
  };
}

function checkSell(position, currentPrice) {
  const profitRate = ((currentPrice - position.entryPrice) / position.entryPrice) * 100;
  const highestPrice = Math.max(position.highestPrice || position.entryPrice, currentPrice);
  const drawdownFromHigh = ((currentPrice - highestPrice) / highestPrice) * 100;

  if (profitRate <= CONFIG.stopLossPercent) {
    return { action: "SELL", reason: `자동 손절 발동 (${profitRate.toFixed(2)}%)`, profitRate, highestPrice };
  }

  if (profitRate >= CONFIG.takeProfitPercent) {
    return { action: "SELL", reason: `자동 익절 발동 (${profitRate.toFixed(2)}%)`, profitRate, highestPrice };
  }

  // V9: 스마트 수익 보호 익절
  const mfe = ((highestPrice - position.entryPrice) / position.entryPrice) * 100;
  const giveBackFromMfe = mfe - profitRate;

  if (mfe >= 3 && giveBackFromMfe >= 1.5 && profitRate > 0) {
    return {
      action: "SELL",
      reason: `스마트 익절 발동 (MFE ${mfe.toFixed(2)}% → 현재 ${profitRate.toFixed(2)}%)`,
      profitRate,
      highestPrice
    };
  }

  if (mfe >= 2 && profitRate <= 0.3) {
    return {
      action: "SELL",
      reason: `약수익 보호 청산 (MFE ${mfe.toFixed(2)}% → 현재 ${profitRate.toFixed(2)}%)`,
      profitRate,
      highestPrice
    };
  }

  if (profitRate >= CONFIG.trailingStartPercent && drawdownFromHigh <= CONFIG.trailingDropPercent) {
    return { action: "SELL", reason: `트레일링 스탑 발동 (${drawdownFromHigh.toFixed(2)}%)`, profitRate, highestPrice };
  }

  return { action: "HOLD", reason: "보유 유지", profitRate, highestPrice };
}

async function runSellCheck() {
  const positions = loadPositions().filter((p) => p.symbol !== "KRW-TEST");
  if (positions.length === 0) return { success: true, message: "보유 포지션 없음", results: [] };

  const tickers = await fetchTicker(positions.map((p) => p.symbol));
  const priceMap = Object.fromEntries(tickers.map((t) => [t.market, t.trade_price]));
  const nextPositions = [];
  const results = [];

  for (const p of positions) {
    const currentPrice = priceMap[p.symbol];
    if (!currentPrice) {
      nextPositions.push(p);
      continue;
    }

    const decision = checkSell(p, currentPrice);

    p.highestPrice = decision.highestPrice;

    p.lowestPrice = Math.min(
      p.lowestPrice || p.entryPrice,
      currentPrice
    );

    if (decision.action === "SELL") {
      const mfe = ((p.highestPrice - p.entryPrice) / p.entryPrice) * 100;
      const mae = ((p.lowestPrice - p.entryPrice) / p.entryPrice) * 100;
      const realized = ((currentPrice - p.entryPrice) / p.entryPrice) * 100;
      const captureRate = mfe > 0 ? (realized / mfe) * 100 : 0;

      saveTradeLog({
        type: "SELL",
        market: p.symbol,
        price: currentPrice,
        volume: String(p.quantity),
        score: 0,
        rsi: 0,
        marketState: "UNKNOWN",
        reason: decision.reason,
        mfe: Number(mfe.toFixed(2)),
        mae: Number(mae.toFixed(2)),
        realized: Number(realized.toFixed(2)),
        captureRate: Number(captureRate.toFixed(2)),
        explain: `Oracle worker 직접 매도 체크 | MFE:${mfe.toFixed(2)}% | MAE:${mae.toFixed(2)}% | 실현:${realized.toFixed(2)}% | 포착률:${captureRate.toFixed(2)}%`,
        mode: CONFIG.dryRun ? "DRY_RUN" : "REAL_ORDER",
      });
      results.push({ symbol: p.symbol, action: "SELL", currentPrice, reason: decision.reason });
    } else {
      nextPositions.push(p);
      results.push({ symbol: p.symbol, action: "HOLD", currentPrice, profitRate: Number(decision.profitRate.toFixed(2)) });
    }
  }

  savePositions(nextPositions);
  return { success: true, results };
}

async function runScanner() {
  const positions = loadPositions().filter((p) => p.symbol !== "KRW-TEST");
  const held = new Set(positions.map((p) => p.symbol));

  if (!CONFIG.tradingEnabled) {
    return { success: true, message: "TRADING_ENABLED=false", results: [] };
  }

  if (positions.length >= CONFIG.maxEntryCoins) {
    return { success: true, message: "최대 보유 개수 도달", results: [] };
  }

  const tickers = await fetchTicker(MARKETS);
  const btcTicker = tickers.find((t) => t.market === "KRW-BTC");
  const btcChangeRate = btcTicker?.signed_change_rate || 0;
  const results = [];

  for (const ticker of tickers) {
    const candles = await fetchCandles(ticker.market);
    const tradePower = await fetchTradePower(ticker.market);
    const result = analyzeMarket(ticker, candles, btcChangeRate, tradePower);
    results.push(result);

    if (
      result.signal === "BUY" &&
      result.score >= CONFIG.minBuyScore &&
      result.rsi <= CONFIG.maxBuyRsi &&
      result.tradePower >= 80 &&
      !result.explain.includes("거래대금:0.00배") &&
      !result.explain.includes("거래대금:0.01배") &&
      !result.explain.includes("거래대금:0.02배") &&
      !result.explain.includes("거래대금:0.03배") &&
      !result.explain.includes("거래대금:0.04배") &&
      !result.explain.includes("거래대금:0.05배") &&
      !result.explain.includes("거래대금:0.06배") &&
      !result.explain.includes("거래대금:0.07배") &&
      !result.explain.includes("거래대금:0.08배") &&
      !result.explain.includes("거래대금:0.09배") &&
      (result.rsi < 60 || result.explain.includes("거래량폭증:있음")) &&
      !result.explain.includes("BTC상대강도:-2.") &&
      !result.explain.includes("BTC상대강도:-3.") &&
      !result.explain.includes("BTC상대강도:-4.") &&
      !result.explain.includes("BTC상대강도:-5.") &&
      !result.explain.includes("BTC상대강도:-6.") &&
      !result.explain.includes("BTC상대강도:-7.") &&
      !result.explain.includes("BTC상대강도:-8.") &&
      !result.explain.includes("BTC상대강도:-9.") &&
      !result.explain.includes("BTC상대강도:-10.") &&
      !isReEntryBlocked(result.code) &&
      !held.has(result.code) &&
      positions.length < CONFIG.maxEntryCoins
    ) {
      const quantity = CONFIG.buyAmount / result.trade_price;

      positions.push({
        symbol: result.code,
        entryPrice: result.trade_price,
        highestPrice: result.trade_price,
        lowestPrice: result.trade_price,
        quantity,
        openedAt: Date.now(),
      });

      held.add(result.code);

      saveTradeLog({
        type: "BUY",
        market: result.code,
        price: result.trade_price,
        amount: CONFIG.buyAmount,
        score: result.score,
        rsi: result.rsi,
        marketState: result.marketState,
        reason: result.reason,
        explain: result.explain,
        mode: CONFIG.dryRun ? "DRY_RUN" : "REAL_ORDER",
      });
    }
  }

  savePositions(positions);
  return { success: true, results };
}

async function runAutoTrader() {
  if (running) return;
  running = true;

  try {
    console.log(`[WORKER] Auto run start: ${new Date().toISOString()}`);
    saveSystemLog("INFO", "ORACLE_WORKER", "자동 실행 시작");

    const sellCheck = await runSellCheck();
    const scanner = await runScanner();

    saveSystemLog("INFO", "ORACLE_WORKER", "자동 실행 완료", {
      sellCheckSuccess: sellCheck.success,
      scannerSuccess: scanner.success,
    });

    console.log("[WORKER] Auto run complete", {
      sellResults: sellCheck.results?.length || 0,
      scanResults: scanner.results?.length || 0,
    });
  } catch (error) {
    console.error("[WORKER] Auto run error:", error.message);
    saveSystemLog("ERROR", "ORACLE_WORKER", "자동 실행 실패", { error: error.message });
  } finally {
    running = false;
  }
}

console.log("[WORKER] Oracle Direct Auto Trader started");
console.log("[WORKER] Next.js server not required");
console.log("[WORKER] DRY_RUN =", CONFIG.dryRun);
console.log("[WORKER] INTERVAL_MS =", INTERVAL_MS);

runAutoTrader();
setInterval(runAutoTrader, INTERVAL_MS);