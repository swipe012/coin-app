import { NextResponse } from "next/server";
import {
  buyMarket,
  sellMarket,
  isDryRun,
} from "../../engine/upbitClient";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const market = body.market;
    const side = body.side;
    const amount = Number(body.amount ?? body.price ?? 10000);
    const volume = body.volume;

    if (!market) {
      return NextResponse.json(
        {
          success: false,
          message: "market 값이 없습니다.",
        },
        { status: 400 }
      );
    }

    if (side !== "bid" && side !== "ask") {
      return NextResponse.json(
        {
          success: false,
          message: "side는 bid 또는 ask만 가능합니다.",
        },
        { status: 400 }
      );
    }

    if (side === "bid") {
      if (!Number.isFinite(amount) || amount < 5000) {
        return NextResponse.json(
          {
            success: false,
            message: "매수 금액은 최소 5,000원 이상이어야 합니다.",
          },
          { status: 400 }
        );
      }

      const result = await buyMarket({
        market,
        amount,
      });

      return NextResponse.json({
        success: true,
        mode: isDryRun() ? "DRY_RUN" : "REAL_ORDER",
        side: "BUY",
        market,
        amount,
        result,
      });
    }

    if (side === "ask") {
      if (!volume) {
        return NextResponse.json(
          {
            success: false,
            message: "매도 수량 volume 값이 없습니다.",
          },
          { status: 400 }
        );
      }

      const result = await sellMarket({
        market,
        volume: String(volume),
      });

      return NextResponse.json({
        success: true,
        mode: isDryRun() ? "DRY_RUN" : "REAL_ORDER",
        side: "SELL",
        market,
        volume,
        result,
      });
    }
  } catch (error: any) {
    console.error("Order API 오류", error);

    return NextResponse.json(
      {
        success: false,
        error: error.message ?? "주문 실패",
      },
      { status: 500 }
    );
  }
}