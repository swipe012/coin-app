import { NextResponse } from "next/server";
import { loadTradeLogs } from "../../engine/tradeLogger";

export const dynamic = "force-dynamic";

type ClosedTrade = {
  market: string;
  buyTime: string;
  sellTime: string;
  buyPrice: number;
  sellPrice: number;
  quantity: number;
  profitRate: number;
  profitKrw: number;
  buyScore?: number;
  buyRsi?: number;
  sellReason: string;
};

function buildClosedTrades() {
  const logs = loadTradeLogs()
    .filter((log) => log.market !== "KRW-TEST")
    .sort((a, b) => new Date(a.time).getTime() - new Date(b.time).getTime());

  const openBuys: Record<string, any[]> = {};
  const closedTrades: ClosedTrade[] = [];
  const unmatchedSells: any[] = [];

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
        sellReason: log.reason,
      });
    }
  }

  return {
    closedTrades,
    unmatchedBuys: Object.values(openBuys).flat(),
    unmatchedSells,
  };
}

export async function GET() {
  try {
    const { closedTrades, unmatchedBuys, unmatchedSells } =
      buildClosedTrades();

    const total = closedTrades.length;
    const wins = closedTrades.filter((trade) => trade.profitKrw > 0);
    const losses = closedTrades.filter((trade) => trade.profitKrw < 0);

    const winRate = total > 0 ? (wins.length / total) * 100 : 0;

    const totalProfitKrw = closedTrades.reduce(
      (sum, trade) => sum + trade.profitKrw,
      0
    );

    const avgProfitRate =
      total > 0
        ? closedTrades.reduce((sum, trade) => sum + trade.profitRate, 0) /
          total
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

    const lossMarkets = losses.map((trade) => trade.market);
    const uniqueLossMarkets = Array.from(new Set(lossMarkets));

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

    return NextResponse.json({
      success: true,
      summary: {
        closedTrades: total,
        wins: wins.length,
        losses: losses.length,
        winRate: Number(winRate.toFixed(2)),
        totalProfitKrw,
        avgProfitRate: Number(avgProfitRate.toFixed(2)),
      },
      strengths,
      problems,
      suggestions,
      cautions,
      recentClosedTrades: closedTrades.slice().reverse().slice(0, 5),
      updatedAt: new Date().toISOString(),
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error.message ?? "성과 조언 생성 실패",
      },
      { status: 500 }
    );
  }
}