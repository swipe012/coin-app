import { NextResponse } from "next/server";
import { strategyConfig } from "../../engine/strategyConfig";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    return NextResponse.json({
      success: true,
      strategyConfig,
      env: {
        TRADING_ENABLED: process.env.TRADING_ENABLED ?? null,

        STRATEGY_MIN_BUY_SCORE: process.env.STRATEGY_MIN_BUY_SCORE ?? null,
        STRATEGY_MIN_BUY_RSI: process.env.STRATEGY_MIN_BUY_RSI ?? null,
        STRATEGY_MAX_BUY_RSI: process.env.STRATEGY_MAX_BUY_RSI ?? null,
        STRATEGY_BLOCK_BEAR_BUY: process.env.STRATEGY_BLOCK_BEAR_BUY ?? null,
        STRATEGY_MAX_ENTRY_COINS: process.env.STRATEGY_MAX_ENTRY_COINS ?? null,

        STRATEGY_STOP_LOSS: process.env.STRATEGY_STOP_LOSS ?? null,
        STRATEGY_TAKE_PROFIT: process.env.STRATEGY_TAKE_PROFIT ?? null,
        STRATEGY_TRAILING_START: process.env.STRATEGY_TRAILING_START ?? null,
        STRATEGY_TRAILING_DROP: process.env.STRATEGY_TRAILING_DROP ?? null,

        STRATEGY_FAKE_PUMP_BLOCK: process.env.STRATEGY_FAKE_PUMP_BLOCK ?? null,

        UPBIT_DRY_RUN: process.env.UPBIT_DRY_RUN ?? null,
        REAL_ORDER_CONFIRM: process.env.REAL_ORDER_CONFIRM ?? null,
      },
      updatedAt: new Date().toISOString(),
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error.message ?? "전략 설정 조회 실패",
      },
      { status: 500 }
    );
  }
}