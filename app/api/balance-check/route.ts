import { NextResponse } from "next/server";
import {
  getKrwBalance,
  calculateBuyAmount,
  isDryRun,
} from "../../engine/upbitClient";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const krwBalance = await getKrwBalance();
    const buyAmount = calculateBuyAmount(krwBalance);

    return NextResponse.json({
      success: true,
      mode: isDryRun() ? "DRY_RUN" : "REAL_ORDER",
      krwBalance,
      buyRatio: Number(process.env.BUY_RATIO ?? 0.1),
      maxBuyAmount: Number(process.env.MAX_BUY_AMOUNT ?? 10000),
      calculatedBuyAmount: buyAmount,
      canBuy: buyAmount >= 5000,
      updatedAt: new Date().toISOString(),
    });
  } catch (error: any) {
    console.error("Balance Check API 오류", error);

    return NextResponse.json(
      {
        success: false,
        error: error.message ?? "잔고 확인 실패",
      },
      { status: 500 }
    );
  }
}