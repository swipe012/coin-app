import { NextResponse } from "next/server";
import { loadTradeLogs, saveTradeLog } from "../../engine/tradeLogger";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const logs = loadTradeLogs();

    return NextResponse.json({
      success: true,
      count: logs.length,
      logs: logs.slice().reverse().slice(0, 100),
      updatedAt: new Date().toISOString(),
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error.message ?? "거래 로그 조회 실패",
      },
      { status: 500 }
    );
  }
}

export async function POST() {
  try {
    const log = saveTradeLog({
      type: "BUY",
      market: "KRW-TEST",
      price: 1000,
      amount: 10000,
      score: 90,
      rsi: 55,
      marketState: "BULL",
      reason: "테스트 거래 로그",
      explain:
        "AI점수:90 | RSI:55.00 | 시장:BULL | 거래량폭증:없음 | 가짜펌핑:없음 | 2차필터:통과",
      mode: "DRY_RUN",
    });

    return NextResponse.json({
      success: true,
      log,
      updatedAt: new Date().toISOString(),
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error.message ?? "거래 로그 생성 실패",
      },
      { status: 500 }
    );
  }
}