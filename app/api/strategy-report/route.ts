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

    const avgScore =
      buys.length > 0
        ? buys.reduce((sum, log) => sum + (log.score ?? 0), 0) / buys.length
        : 0;

    const avgRsi =
      buys.length > 0
        ? buys.reduce((sum, log) => sum + (log.rsi ?? 0), 0) / buys.length
        : 0;

    const marketCounts: Record<string, number> = {};
    const stateCounts: Record<string, number> = {};

    for (const log of logs) {
      marketCounts[log.market] = (marketCounts[log.market] ?? 0) + 1;

      if (log.marketState) {
        stateCounts[log.marketState] = (stateCounts[log.marketState] ?? 0) + 1;
      }
    }

    const warnings: string[] = [];
    const suggestions: string[] = [];
    const strengths: string[] = [];

    if (total === 0) {
      warnings.push("실제 분석 가능한 거래 로그가 아직 없습니다. KRW-TEST 로그는 분석에서 제외됩니다.");
      suggestions.push("DRY_RUN 자동매매를 더 돌려 실제 KRW 코인 거래 로그를 쌓으세요.");
    }

    if (total > 0 && total < 20) {
      warnings.push(
        "거래 데이터가 아직 부족합니다. 최소 20건 이상 쌓이면 더 신뢰도 높은 분석이 가능합니다."
      );
    }

    if (avgScore >= 90) {
      strengths.push("BUY 평균 AI 점수가 높습니다. 진입 필터가 비교적 엄격하게 작동 중입니다.");
    } else if (avgScore > 0 && avgScore < 80) {
      warnings.push("BUY 평균 AI 점수가 낮습니다. 낮은 점수 진입이 많을 수 있습니다.");
      suggestions.push("BUY 기준 점수를 85~90 이상으로 올리는 것을 검토하세요.");
    }

    if (avgRsi > 68) {
      warnings.push("BUY 평균 RSI가 높습니다. 과열 구간 진입 가능성이 있습니다.");
      suggestions.push("RSI 상한을 65 이하로 낮추는 것을 검토하세요.");
    } else if (avgRsi >= 45 && avgRsi <= 62) {
      strengths.push("BUY 평균 RSI가 안정적인 진입 구간에 있습니다.");
    }

    if ((stateCounts["BEAR"] ?? 0) > 0) {
      warnings.push("BEAR 상태에서 발생한 거래가 있습니다.");
      suggestions.push("BEAR 상태에서는 신규 BUY를 차단하거나 비중을 줄이는 것이 좋습니다.");
    }

    const topMarkets = Object.entries(marketCounts)
      .map(([market, count]) => ({ market, count }))
      .sort((a, b) => b.count - a.count);

    if (topMarkets.length > 0) {
      strengths.push(`가장 많이 거래된 코인은 ${topMarkets[0].market}입니다.`);
    }

    if (suggestions.length === 0) {
      suggestions.push("현재 로그 기준으로는 큰 문제점이 발견되지 않았습니다. DRY_RUN 데이터를 더 쌓아보세요.");
    }

    return NextResponse.json({
      success: true,
      dataStatus: total < 20 ? "INSUFFICIENT_DATA" : "ENOUGH_DATA",
      ignoredTestLogs: allLogs.length - logs.length,
      summary: {
        totalTrades: total,
        buyCount: buys.length,
        sellCount: sells.length,
        avgBuyScore: Number(avgScore.toFixed(2)),
        avgBuyRsi: Number(avgRsi.toFixed(2)),
      },
      strengths,
      warnings,
      suggestions,
      topMarkets,
      stateCounts,
      updatedAt: new Date().toISOString(),
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error.message ?? "전략 분석 실패",
      },
      { status: 500 }
    );
  }
}