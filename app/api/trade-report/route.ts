import { NextResponse } from "next/server";
import { loadTradeLogs } from "../../engine/tradeLogger";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const allLogs = loadTradeLogs();
    const logs = allLogs.filter((log) => log.market !== "KRW-TEST");

    const total = logs.length;
    const buys = logs.filter((log) => log.type === "BUY");
    const sells = logs.filter((log) => log.type === "SELL");

    const marketCount: Record<string, number> = {};
    const marketStateCount: Record<string, number> = {};

    let totalScore = 0;
    let scoreCount = 0;
    let totalRsi = 0;
    let rsiCount = 0;

    for (const log of logs) {
      marketCount[log.market] = (marketCount[log.market] ?? 0) + 1;

      if (log.marketState) {
        marketStateCount[log.marketState] =
          (marketStateCount[log.marketState] ?? 0) + 1;
      }

      if (typeof log.score === "number") {
        totalScore += log.score;
        scoreCount += 1;
      }

      if (typeof log.rsi === "number") {
        totalRsi += log.rsi;
        rsiCount += 1;
      }
    }

    const topMarkets = Object.entries(marketCount)
      .map(([market, count]) => ({ market, count }))
      .sort((a, b) => b.count - a.count);

    return NextResponse.json({
      success: true,
      summary: {
        totalTrades: total,
        buyCount: buys.length,
        sellCount: sells.length,
        ignoredTestLogs: allLogs.length - logs.length,
        avgScore:
          scoreCount > 0 ? Number((totalScore / scoreCount).toFixed(2)) : 0,
        avgRsi:
          rsiCount > 0 ? Number((totalRsi / rsiCount).toFixed(2)) : 0,
      },
      marketStateCount,
      topMarkets,
      recentLogs: logs.slice(-10).reverse(),
      updatedAt: new Date().toISOString(),
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error.message ?? "거래 리포트 생성 실패",
      },
      { status: 500 }
    );
  }
}