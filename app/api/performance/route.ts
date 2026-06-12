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
  buyExplain?: string;
  sellReason: string;
  sellExplain?: string;
};

function splitExplain(explain?: string) {
  if (!explain) return [];

  return explain
    .split("|")
    .map((item) => item.trim())
    .filter(Boolean);
}

export async function GET() {
  try {
    const logs = loadTradeLogs()
      .filter((log) => log.market !== "KRW-TEST")
      .sort((a, b) => new Date(a.time).getTime() - new Date(b.time).getTime());

    const openBuys: Record<string, any[]> = {};
    const unmatchedSells: any[] = [];
    const closedTrades: ClosedTrade[] = [];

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

        const profitRate = ((log.price - buyLog.price) / buyLog.price) * 100;
        const profitKrw = (log.price - buyLog.price) * quantity;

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

    const totalTrades = closedTrades.length;
    const wins = closedTrades.filter((trade) => trade.profitKrw > 0);
    const losses = closedTrades.filter((trade) => trade.profitKrw < 0);

    const totalProfitKrw = closedTrades.reduce(
      (sum, trade) => sum + trade.profitKrw,
      0
    );

    const avgProfitRate =
      totalTrades > 0
        ? closedTrades.reduce((sum, trade) => sum + trade.profitRate, 0) /
          totalTrades
        : 0;

    const winRate = totalTrades > 0 ? (wins.length / totalTrades) * 100 : 0;

    const marketMap: Record<string, any> = {};
    const explainMap: Record<string, any> = {};

    for (const trade of closedTrades) {
      if (!marketMap[trade.market]) {
        marketMap[trade.market] = {
          market: trade.market,
          trades: 0,
          wins: 0,
          losses: 0,
          totalProfitKrw: 0,
          avgProfitRate: 0,
        };
      }

      marketMap[trade.market].trades += 1;
      marketMap[trade.market].totalProfitKrw += trade.profitKrw;

      if (trade.profitKrw > 0) {
        marketMap[trade.market].wins += 1;
      }

      if (trade.profitKrw < 0) {
        marketMap[trade.market].losses += 1;
      }

      marketMap[trade.market].avgProfitRate += trade.profitRate;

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

    const byMarket = Object.values(marketMap).map((item: any) => ({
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

    const bestMarkets = [...byMarket].sort(
      (a: any, b: any) => b.totalProfitKrw - a.totalProfitKrw
    );

    const worstMarkets = [...byMarket].sort(
      (a: any, b: any) => a.totalProfitKrw - b.totalProfitKrw
    );

    const bestExplainPatterns = [...byExplainPattern].sort(
      (a: any, b: any) => b.totalProfitKrw - a.totalProfitKrw
    );

    const worstExplainPatterns = [...byExplainPattern].sort(
      (a: any, b: any) => a.totalProfitKrw - b.totalProfitKrw
    );

    return NextResponse.json({
      success: true,
      summary: {
        closedTrades: totalTrades,
        wins: wins.length,
        losses: losses.length,
        winRate: Number(winRate.toFixed(2)),
        totalProfitKrw,
        avgProfitRate: Number(avgProfitRate.toFixed(2)),
      },
      unmatched: {
        buyCount: unmatchedBuys.length,
        sellCount: unmatchedSells.length,
        buys: unmatchedBuys.slice().reverse().slice(0, 10),
        sells: unmatchedSells.slice().reverse().slice(0, 10),
      },
      byMarket,
      byExplainPattern,
      bestMarkets: bestMarkets.slice(0, 5),
      worstMarkets: worstMarkets.slice(0, 5),
      bestExplainPatterns: bestExplainPatterns.slice(0, 10),
      worstExplainPatterns: worstExplainPatterns.slice(0, 10),
      recentClosedTrades: closedTrades.slice().reverse().slice(0, 10),
      note:
        totalTrades === 0
          ? "아직 BUY와 SELL이 한 쌍으로 연결된 종료 거래가 없습니다."
          : "종료된 거래 기준 성과 분석입니다.",
      updatedAt: new Date().toISOString(),
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error.message ?? "성과 분석 실패",
      },
      { status: 500 }
    );
  }
}