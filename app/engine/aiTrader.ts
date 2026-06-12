import { generateSignal } from "./signalEngine";
import { riskManager } from "./riskManager";
import { strategyConfig } from "./strategyConfig";
import { checkEntryFilter } from "./entryFilter";
import { buildTradeExplain } from "./tradeExplain";

type Coin = {
  code: string;
  trade_price: number;
  signed_change_rate: number;
  acc_trade_price_24h: number;
};

type Candles = {
  closes: number[];
  volumes: number[];
};

export async function runAITrader(coin: Coin, candles: Candles) {
  try {
    if (!candles || candles.closes.length < 60 || candles.volumes.length < 60) {
      return {
        signal: "WAIT",
        score: 0,
        rsi: 50,
        marketState: "UNKNOWN",
        reason: "데이터 부족",
        explain: "데이터 부족",
      };
    }

    const result = generateSignal(candles.closes, candles.volumes);

    const rsi = result.indicators?.rsi ?? 50;
    const volumeExplosion = result.indicators?.volumeExplosion ?? false;
    const fakePump = result.indicators?.fakePump ?? false;

    const hasOpenPosition = riskManager.getPosition(coin.code) !== null;
    const currentPositions = riskManager.getPositionCount();

    const risk = riskManager.canBuy({
      symbol: coin.code,
      currentPositions,
      hasOpenPosition,
    });

    const sellCheck = riskManager.shouldSell(coin.code, coin.trade_price);

    let finalSignal = result.signal;
    let reason = "대기";

    let entryFilterPassed = false;
    let entryFilterReason = "BUY 신호 아님";

    if (result.signal === "SELL") {
      if (result.marketState === "BEAR") {
        reason = "BEAR 시장 전환 매도";
      } else if (rsi > 78) {
        reason = "RSI 과열 매도";
      } else if (result.score <= 20) {
        reason = "AI 점수 약화 매도";
      } else {
        reason = "SELL 신호 발생";
      }
    }

    if (!risk.allowed && result.signal === "BUY") {
      finalSignal = "HOLD";
      reason = risk.reason;
    }

    if (strategyConfig.fakePumpBlock && fakePump) {
      finalSignal = "HOLD";
      reason = "가짜 펌핑 차단";
    }

    if (sellCheck.allowed) {
      finalSignal = "SELL";
      reason = sellCheck.reason;
    }

    if (rsi > 78) {
      finalSignal = "SELL";
      reason = "RSI 과열 매도";
    }

    const scoreBuyCondition =
      result.score >= strategyConfig.minBuyScore &&
      result.marketState === "BULL" &&
      rsi >= strategyConfig.minBuyRsi &&
      rsi <= strategyConfig.maxBuyRsi &&
      (!strategyConfig.fakePumpBlock || !fakePump) &&
      risk.allowed;

    const standardBuyCondition =
      result.signal === "BUY" &&
      result.score >= strategyConfig.minBuyScore &&
      result.marketState === "BULL" &&
      volumeExplosion &&
      (!strategyConfig.fakePumpBlock || !fakePump) &&
      risk.allowed;

    if (standardBuyCondition) {
      finalSignal = "BUY";
      reason = "정석 매수 조건";
    }

    if (scoreBuyCondition) {
      finalSignal = "BUY";
      reason = "전략 설정 기반 AI 매수 조건";
    }

    if (finalSignal === "BUY") {
      const entryFilter = checkEntryFilter({
        market: coin.code,
        closes: candles.closes,
        volumes: candles.volumes,
        score: result.score,
        rsi,
        marketState: result.marketState,
      });

      entryFilterPassed = entryFilter.allowed;
      entryFilterReason = entryFilter.reason;

      if (!entryFilter.allowed) {
        finalSignal = "HOLD";
        reason = entryFilter.reason;
      } else {
        reason = `${reason} / ${entryFilter.reason}`;
      }
    }

    const explain = buildTradeExplain({
      score: result.score,
      rsi,
      marketState: result.marketState,
      volumeExplosion,
      fakePump,
      entryFilterPassed,
      entryFilterReason,
    });

    console.log(
      `[${coin.code}]`,
      finalSignal,
      `점수:${result.score}`,
      `RSI:${rsi.toFixed(1)}`,
      `시장:${result.marketState}`,
      `거래량폭증:${volumeExplosion}`,
      `가짜펌핑:${fakePump}`,
      `이유:${reason}`,
      `설명:${explain}`
    );

    return {
      signal: finalSignal,
      score: result.score,
      rsi,
      marketState: result.marketState,
      reason,
      explain,
    };
  } catch (err) {
    console.log("AI Trader 오류", err);

    return {
      signal: "ERROR",
      score: 0,
      rsi: 0,
      marketState: "UNKNOWN",
      reason: "AI 오류",
      explain: "AI 오류",
    };
  }
}