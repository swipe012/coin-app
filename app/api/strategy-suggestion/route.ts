import { NextResponse } from "next/server";
import { loadTradeLogs } from "../../engine/tradeLogger";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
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

    const suggestedConfig = {
      minBuyScore: avgScore >= 90 ? 85 : 90,
      maxBuyRsi: avgRsi > 65 ? 62 : 70,
      minBuyRsi: 40,
      blockBearMarketBuy: true,
      maxEntryCoins: 3,
      useTrailingStop: true,
      stopLossPercent: -2,
      takeProfitPercent: 7,
      trailingStartPercent: 3,
      trailingDropPercent: -2,
    };

    const reasons: string[] = [];

    if (logs.length < 20) {
      reasons.push("거래 로그가 20건 미만이라 보수적인 기본 추천값을 유지합니다.");
    }

    if (avgScore >= 90) {
      reasons.push("BUY 평균 점수가 높아 현재 점수 필터는 양호합니다.");
    } else {
      reasons.push("BUY 평균 점수가 낮거나 데이터가 부족해 minBuyScore를 보수적으로 설정합니다.");
    }

    if (avgRsi > 65) {
      reasons.push("BUY 평균 RSI가 높은 편이라 RSI 상한을 낮추는 추천을 적용했습니다.");
    } else {
      reasons.push("BUY 평균 RSI가 과열권이 아니므로 기본 RSI 상한을 유지합니다.");
    }

    return NextResponse.json({
      success: true,
      dataStatus: logs.length < 20 ? "INSUFFICIENT_DATA" : "ENOUGH_DATA",
      ignoredTestLogs: allLogs.length - logs.length,
      basedOn: {
        totalTrades: logs.length,
        buyCount: buys.length,
        avgBuyScore: Number(avgScore.toFixed(2)),
        avgBuyRsi: Number(avgRsi.toFixed(2)),
      },
      suggestedConfig,
      reasons,
      caution:
        "이 추천값은 자동 적용되지 않습니다. DRY_RUN에서 충분히 검증한 뒤 적용하는 것이 안전합니다.",
      updatedAt: new Date().toISOString(),
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error.message ?? "전략 추천 생성 실패",
      },
      { status: 500 }
    );
  }
}