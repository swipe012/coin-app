import { NextResponse } from "next/server";
import { strategyConfig } from "../../engine/strategyConfig";
import { loadTradeLogs } from "../../engine/tradeLogger";

export const dynamic = "force-dynamic";

function buildSuggestion() {
  const allLogs = loadTradeLogs();
  const logs = allLogs.filter((log) => log.market !== "KRW-TEST");
  const buys = logs.filter((log) => log.type === "BUY");

  const avgScore =
    buys.length > 0
      ? buys.reduce((sum, log) => sum + (log.score ?? 0), 0) / buys.length
      : 0;

  const avgRsi =
    buys.length > 0
      ? buys.reduce((sum, log) => sum + (log.rsi ?? 0), 0) / buys.length
      : 0;

  return {
    suggestedConfig: {
      minBuyScore: avgScore >= 90 ? 85 : 90,
      maxBuyRsi: avgRsi > 65 ? 62 : 70,
      minBuyRsi: 40,
      blockBearMarketBuy: true,
      maxEntryCoins: 3,
      stopLossPercent: -2,
      takeProfitPercent: 7,
      trailingStartPercent: 3,
      trailingDropPercent: -2,
      fakePumpBlock: true,
    },
    basedOn: {
      totalTrades: logs.length,
      buyCount: buys.length,
      avgBuyScore: Number(avgScore.toFixed(2)),
      avgBuyRsi: Number(avgRsi.toFixed(2)),
      ignoredTestLogs: allLogs.length - logs.length,
    },
  };
}

export async function GET() {
  try {
    const suggestion = buildSuggestion();

    const current = strategyConfig;
    const suggested = suggestion.suggestedConfig;

    const differences = Object.entries(suggested).map(([key, suggestedValue]) => {
      const currentValue = (current as any)[key];

      return {
        key,
        currentValue,
        suggestedValue,
        same: currentValue === suggestedValue,
        action:
          currentValue === suggestedValue
            ? "KEEP"
            : "REVIEW",
      };
    });

    const reviewCount = differences.filter((item) => !item.same).length;

    return NextResponse.json({
      success: true,
      status: reviewCount === 0 ? "CONFIG_OK" : "REVIEW_NEEDED",
      basedOn: suggestion.basedOn,
      currentConfig: current,
      suggestedConfig: suggested,
      differences,
      message:
        reviewCount === 0
          ? "현재 전략 설정은 추천값과 일치합니다."
          : "추천값과 다른 설정이 있습니다. DRY_RUN 검증 후 변경을 검토하세요.",
      updatedAt: new Date().toISOString(),
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error.message ?? "전략 비교 실패",
      },
      { status: 500 }
    );
  }
}