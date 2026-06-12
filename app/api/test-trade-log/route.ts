import { NextResponse } from "next/server";
import { saveTradeLog, loadTradeLogs } from "../../engine/tradeLogger";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    saveTradeLog({
      type: "BUY",
      market: "KRW-TEST",
      price: 1000,
      amount: 10000,
      score: 90,
      rsi: 55,
      marketState: "BULL",
      reason: "테스트 거래 로그",
      mode: "DRY_RUN",
    });

    return NextResponse.json({
      success: true,
      message: "테스트 거래 로그 저장 완료",
      logs: loadTradeLogs(),
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error.message ?? "테스트 로그 저장 실패",
      },
      { status: 500 }
    );
  }
}