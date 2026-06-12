import { NextResponse } from "next/server";
import { loadPositions } from "../../engine/positionStore";
import { loadTradeLogs } from "../../engine/tradeLogger";
import { strategyConfig } from "../../engine/strategyConfig";
import { isDryRun, isRealOrderConfirmed } from "../../engine/upbitClient";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const positions = loadPositions().filter(
      (item) => item.symbol !== "KRW-TEST"
    );

    const logs = loadTradeLogs().filter(
      (item) => item.market !== "KRW-TEST"
    );

    const dryRun = isDryRun();
    const realOrderConfirmed = isRealOrderConfirmed();

    const mode = dryRun ? "DRY_RUN" : "REAL_ORDER";

    const safetyStatus =
      dryRun
        ? "SAFE_SIMULATION"
        : realOrderConfirmed
          ? "LIVE_TRADING_CONFIRMED"
          : "REAL_ORDER_BLOCKED";

    return NextResponse.json({
      success: true,
      status: safetyStatus,
      mode,
      engine: {
        scanner: "READY",
        sellEngine: "READY",
        orderEngine: "READY",
        tradeLogger: "READY",
        strategyConfig: "READY",
      },
      safety: {
        dryRun,
        realOrderEnabled: !dryRun,
        realOrderConfirmed,
        warning:
          dryRun
            ? "DRY_RUN 모드입니다. 실제 주문은 실행되지 않습니다."
            : realOrderConfirmed
              ? "실제 주문 모드입니다. 매우 주의하세요."
              : "실제 주문 설정이지만 REAL_ORDER_CONFIRM 값이 없어 주문이 차단됩니다.",
      },
      counts: {
        openPositions: positions.length,
        tradeLogs: logs.length,
      },
      strategyConfig,
      updatedAt: new Date().toISOString(),
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error.message ?? "시스템 상태 조회 실패",
      },
      { status: 500 }
    );
  }
}