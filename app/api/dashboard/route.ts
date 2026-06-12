import { NextResponse } from "next/server";
import { loadPositions } from "../../engine/positionStore";
import { loadTradeLogs } from "../../engine/tradeLogger";
import { loadSystemLogs } from "../../engine/systemLogger";
import { strategyConfig } from "../../engine/strategyConfig";
import { isDryRun, isRealOrderConfirmed } from "../../engine/upbitClient";

export const dynamic = "force-dynamic";

async function fetchTicker(markets: string[]) {
  if (markets.length === 0) return [];

  const url = `https://api.upbit.com/v1/ticker?markets=${markets.join(",")}`;

  const res = await fetch(url, {
    cache: "no-store",
  });

  if (!res.ok) {
    return [];
  }

  return res.json();
}

function splitExplain(explain?: string) {
  if (!explain) return [];

  return explain
    .split("|")
    .map((item) => item.trim())
    .filter(Boolean);
}

function buildTradeSummary() {
  const allLogs = loadTradeLogs();
  const logs = allLogs.filter((log) => log.market !== "KRW-TEST");

  const buys = logs.filter((log) => log.type === "BUY");
  const sells = logs.filter((log) => log.type === "SELL");

  const avgScore =
    buys.length > 0
      ? buys.reduce((sum, log) => sum + (log.score ?? 0), 0) / buys.length
      : 0;

  const avgRsi =
    buys.length > 0
      ? buys.reduce((sum, log) => sum + (log.rsi ?? 0), 0) / buys.length
      : 0;

  return {
    totalTrades: logs.length,
    buyCount: buys.length,
    sellCount: sells.length,
    ignoredTestLogs: allLogs.length - logs.length,
    avgBuyScore: Number(avgScore.toFixed(2)),
    avgBuyRsi: Number(avgRsi.toFixed(2)),
    recentLogs: logs.slice(-5).reverse(),
  };
}

function buildPerformanceData() {
  const logs = loadTradeLogs()
    .filter((log) => log.market !== "KRW-TEST")
    .sort((a, b) => new Date(a.time).getTime() - new Date(b.time).getTime());

  const openBuys: Record<string, any[]> = {};
  const unmatchedSells: any[] = [];
  const closedTrades: any[] = [];

  for (const log of logs) {
    if (log.type === "BUY") {
      if (!openBuys[log.market]) {
        openBuys[log.market] = [];
      }

      openBuys[log.market].push(log);
    }

    if (log.type === "SELL") {
      const buyLog = openBuys[log.market]?.shift();

      if (!buyLog || !buyLog.price || !log.price) {
        unmatchedSells.push(log);
        continue;
      }

      const quantity =
        Number(log.volume) ||
        (buyLog.amount && buyLog.price ? buyLog.amount / buyLog.price : 0);

      const profitRate =
        ((log.price - buyLog.price) / buyLog.price) * 100;

      const profitKrw =
        (log.price - buyLog.price) * quantity;

      closedTrades.push({
        market: log.market,
        buyTime: buyLog.time,
        sellTime: log.time,
        buyPrice: buyLog.price,
        sellPrice: log.price,
        quantity,
        profitRate: Number(profitRate.toFixed(2)),
        profitKrw: Math.round(profitKrw),
        buyScore: buyLog.score,
        buyRsi: buyLog.rsi,
        buyExplain: buyLog.explain,
        sellReason: log.reason,
        sellExplain: log.explain,
      });
    }
  }

  const unmatchedBuys = Object.values(openBuys).flat();

  const wins = closedTrades.filter((trade) => trade.profitKrw > 0);
  const losses = closedTrades.filter((trade) => trade.profitKrw < 0);

  const totalProfitKrw = closedTrades.reduce(
    (sum, trade) => sum + trade.profitKrw,
    0
  );

  const avgProfitRate =
    closedTrades.length > 0
      ? closedTrades.reduce((sum, trade) => sum + trade.profitRate, 0) /
        closedTrades.length
      : 0;

  const winRate =
    closedTrades.length > 0 ? (wins.length / closedTrades.length) * 100 : 0;

  const explainMap: Record<string, any> = {};

  for (const trade of closedTrades) {
    const explainItems = splitExplain(trade.buyExplain);

    for (const item of explainItems) {
      if (!explainMap[item]) {
        explainMap[item] = {
          pattern: item,
          trades: 0,
          wins: 0,
          losses: 0,
          totalProfitKrw: 0,
          avgProfitRate: 0,
        };
      }

      explainMap[item].trades += 1;
      explainMap[item].totalProfitKrw += trade.profitKrw;
      explainMap[item].avgProfitRate += trade.profitRate;

      if (trade.profitKrw > 0) {
        explainMap[item].wins += 1;
      }

      if (trade.profitKrw < 0) {
        explainMap[item].losses += 1;
      }
    }
  }

  const byExplainPattern = Object.values(explainMap).map((item: any) => ({
    ...item,
    winRate:
      item.trades > 0
        ? Number(((item.wins / item.trades) * 100).toFixed(2))
        : 0,
    avgProfitRate:
      item.trades > 0
        ? Number((item.avgProfitRate / item.trades).toFixed(2))
        : 0,
  }));

  const bestExplainPatterns = [...byExplainPattern].sort(
    (a: any, b: any) => b.totalProfitKrw - a.totalProfitKrw
  );

  const worstExplainPatterns = [...byExplainPattern].sort(
    (a: any, b: any) => a.totalProfitKrw - b.totalProfitKrw
  );

  return {
    closedTrades,
    wins,
    losses,
    unmatchedBuys,
    unmatchedSells,
    summary: {
      closedTrades: closedTrades.length,
      wins: wins.length,
      losses: losses.length,
      winRate: Number(winRate.toFixed(2)),
      totalProfitKrw,
      avgProfitRate: Number(avgProfitRate.toFixed(2)),
      unmatchedBuyCount: unmatchedBuys.length,
      unmatchedSellCount: unmatchedSells.length,
      recentClosedTrades: closedTrades.slice().reverse().slice(0, 5),
      byExplainPattern,
      bestExplainPatterns: bestExplainPatterns.slice(0, 10),
      worstExplainPatterns: worstExplainPatterns.slice(0, 10),
    },
  };
}

function buildPerformanceAdvice(performanceData: ReturnType<typeof buildPerformanceData>) {
  const { closedTrades, wins, losses, unmatchedBuys, unmatchedSells } =
    performanceData;

  const total = closedTrades.length;
  const winRate =
    total > 0 ? (wins.length / total) * 100 : 0;

  const totalProfitKrw = closedTrades.reduce(
    (sum, trade) => sum + trade.profitKrw,
    0
  );

  const avgProfitRate =
    total > 0
      ? closedTrades.reduce((sum, trade) => sum + trade.profitRate, 0) / total
      : 0;

  const strengths: string[] = [];
  const problems: string[] = [];
  const suggestions: string[] = [];
  const cautions: string[] = [];

  if (total === 0) {
    cautions.push("아직 종료된 거래가 없습니다. 성과 판단을 하기에는 데이터가 부족합니다.");
    suggestions.push("DRY_RUN 상태로 BUY → SELL 한 쌍의 거래를 더 쌓으세요.");
  }

  if (total > 0 && total < 20) {
    cautions.push("종료 거래가 20건 미만입니다. 지금은 전략을 크게 바꾸기보다 데이터 수집이 우선입니다.");
  }

  if (total >= 1) {
    if (winRate >= 60) {
      strengths.push(`현재 승률은 ${winRate.toFixed(2)}%로 양호합니다.`);
    } else {
      problems.push(`현재 승률은 ${winRate.toFixed(2)}%로 낮습니다.`);
    }

    if (totalProfitKrw > 0) {
      strengths.push(`총 실현손익이 ${totalProfitKrw.toLocaleString()}원으로 플러스입니다.`);
    } else if (totalProfitKrw < 0) {
      problems.push(`총 실현손익이 ${totalProfitKrw.toLocaleString()}원으로 마이너스입니다.`);
    }

    if (avgProfitRate < -1.5) {
      problems.push(`평균 손익률이 ${avgProfitRate.toFixed(2)}%로 손실 폭이 큽니다.`);
      suggestions.push("손절 기준 -2%는 정상 작동했지만, 진입 조건을 더 보수적으로 조정할지 검토하세요.");
    }
  }

  const uniqueLossMarkets = Array.from(
    new Set(losses.map((trade) => trade.market))
  );

  if (uniqueLossMarkets.length > 0) {
    problems.push(`손실이 발생한 코인: ${uniqueLossMarkets.join(", ")}`);
  }

  const highScoreLosses = losses.filter(
    (trade) => (trade.buyScore ?? 0) >= 100
  );

  if (highScoreLosses.length > 0) {
    problems.push("AI 점수가 높았는데도 손실난 거래가 있습니다.");
    suggestions.push("점수만 믿기보다 시장상태, 거래량, 추세 지속 여부를 함께 검증해야 합니다.");
  }

  const stopLossTrades = closedTrades.filter((trade) =>
    trade.sellReason.includes("손절")
  );

  if (stopLossTrades.length > 0) {
    problems.push(`손절로 종료된 거래가 ${stopLossTrades.length}건 있습니다.`);
    suggestions.push("손절은 정상 작동했습니다. 다만 손절이 반복되면 매수 진입 조건을 강화해야 합니다.");
  }

  if (unmatchedSells.length > 0) {
    cautions.push(
      `BUY 로그 없이 SELL만 있는 거래가 ${unmatchedSells.length}건 있습니다. 과거 포지션 정리 로그일 가능성이 큽니다.`
    );
  }

  if (unmatchedBuys.length > 0) {
    cautions.push(
      `아직 청산되지 않은 BUY 로그가 ${unmatchedBuys.length}건 있습니다.`
    );
  }

  if (suggestions.length === 0) {
    suggestions.push("현재 데이터 기준으로는 큰 전략 변경보다 DRY_RUN 데이터 축적이 우선입니다.");
  }

  return {
    strengths,
    problems,
    suggestions,
    cautions,
  };
}

function buildSystemLogSummary() {
  const logs = loadSystemLogs();

  return {
    count: logs.length,
    infoCount: logs.filter((log) => log.level === "INFO").length,
    warnCount: logs.filter((log) => log.level === "WARN").length,
    errorCount: logs.filter((log) => log.level === "ERROR").length,
    recentLogs: logs.slice().reverse().slice(0, 5),
  };
}

function buildStrategyHealth(tradeSummary: ReturnType<typeof buildTradeSummary>) {
  const warnings: string[] = [];
  const strengths: string[] = [];

  if (tradeSummary.totalTrades < 20) {
    warnings.push("실제 거래 로그가 부족합니다. 최소 20건 이상 DRY_RUN 데이터를 쌓는 것이 좋습니다.");
  }

  if (!strategyConfig.tradingEnabled) {
    warnings.push("TRADING_ENABLED=false 상태입니다. 신규 BUY가 차단됩니다.");
  }

  if (strategyConfig.minBuyScore >= 90) {
    strengths.push("매수 점수 기준이 보수적으로 설정되어 있습니다.");
  }

  if (strategyConfig.blockBearMarketBuy) {
    strengths.push("하락장 신규 매수 차단이 활성화되어 있습니다.");
  }

  if (strategyConfig.fakePumpBlock) {
    strengths.push("가짜 펌핑 차단이 활성화되어 있습니다.");
  }

  if (strategyConfig.stopLossPercent <= -3) {
    warnings.push("손절폭이 다소 넓습니다. 현재 시장 변동성에 따라 조정 검토가 필요합니다.");
  }

  return {
    status: warnings.length === 0 ? "GOOD" : "CHECK_NEEDED",
    strengths,
    warnings,
  };
}

export async function GET() {
  try {
    const rawPositions = loadPositions().filter(
      (position) => position.symbol !== "KRW-TEST"
    );

    const markets = rawPositions.map((position) => position.symbol);
    const tickers = await fetchTicker(markets);

    const positions = rawPositions.map((position) => {
      const ticker = tickers.find((item: any) => item.market === position.symbol);
      const currentPrice = ticker?.trade_price ?? position.entryPrice;

      const profitRate =
        ((currentPrice - position.entryPrice) / position.entryPrice) * 100;

      const profitKrw =
        (currentPrice - position.entryPrice) * position.quantity;

      return {
        ...position,
        currentPrice,
        profitRate: Number(profitRate.toFixed(2)),
        profitKrw: Math.round(profitKrw),
      };
    });

    const totalProfitKrw = positions.reduce(
      (sum, position) => sum + (position.profitKrw ?? 0),
      0
    );

    const avgProfitRate =
      positions.length > 0
        ? positions.reduce((sum, position) => sum + position.profitRate, 0) /
          positions.length
        : 0;

    const tradeSummary = buildTradeSummary();
    const performanceData = buildPerformanceData();
    const performance = performanceData.summary;
    const performanceAdvice = buildPerformanceAdvice(performanceData);
    const systemLogs = buildSystemLogSummary();
    const strategyHealth = buildStrategyHealth(tradeSummary);

    const dryRun = isDryRun();
    const realOrderConfirmed = isRealOrderConfirmed();
    const mode = dryRun ? "DRY_RUN" : "REAL_ORDER";

    return NextResponse.json({
      success: true,
      mode,
      updatedAt: new Date().toISOString(),
      systemStatus: {
        status: dryRun
          ? "SAFE_SIMULATION"
          : realOrderConfirmed
            ? "LIVE_TRADING_CONFIRMED"
            : "REAL_ORDER_BLOCKED",
        tradingEnabled: strategyConfig.tradingEnabled,
        dryRun,
        realOrderEnabled: !dryRun,
        realOrderConfirmed,
        warning:
          dryRun
            ? "DRY_RUN 모드입니다. 실제 주문은 실행되지 않습니다."
            : realOrderConfirmed
              ? "실제 주문 모드입니다. 매우 주의하세요."
              : "실제 주문 설정이지만 REAL_ORDER_CONFIRM 값이 없어 주문이 차단됩니다.",
        engine: {
          scanner: "READY",
          sellEngine: "READY",
          orderEngine: "READY",
          tradeLogger: "READY",
          strategyConfig: "READY",
          systemLogger: "READY",
        },
      },
      positions: {
        count: positions.length,
        totalProfitKrw,
        avgProfitRate: Number(avgProfitRate.toFixed(2)),
        items: positions,
      },
      tradeSummary,
      performance,
      performanceAdvice,
      systemLogs,
      strategyConfig,
      strategyHealth,
      automation: {
        autoRunApi: "/api/auto-run",
        scannerApi: "/api/scanner",
        checkSellApi: "/api/check-sell",
        worker: "coin-worker",
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error.message ?? "대시보드 데이터 생성 실패",
      },
      { status: 500 }
    );
  }
}