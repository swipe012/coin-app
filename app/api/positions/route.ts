import { NextResponse } from "next/server";
import { riskManager } from "../../engine/riskManager";
import { loadPositions } from "../../engine/positionStore";

export const dynamic = "force-dynamic";

async function fetchTicker(markets: string[]) {
  if (markets.length === 0) return [];

  const url = `https://api.upbit.com/v1/ticker?markets=${markets.join(",")}`;

  const res = await fetch(url, {
    cache: "no-store",
  });

  if (!res.ok) {
    return [];
  }

  return res.json();
}

export async function GET() {
  try {
    const memoryPositions = riskManager.getAllPositions();
    const storedPositions = loadPositions();

    const mergedMap = new Map();

    for (const position of storedPositions) {
      if (position.symbol !== "KRW-TEST") {
        mergedMap.set(position.symbol, position);
      }
    }

    for (const position of memoryPositions) {
      if (position.symbol !== "KRW-TEST") {
        mergedMap.set(position.symbol, position);
      }
    }

    const positions = Array.from(mergedMap.values());
    const markets = positions.map((item) => item.symbol);

    const tickers = await fetchTicker(markets);

    const enrichedPositions = positions.map((position) => {
      const ticker = tickers.find((item: any) => item.market === position.symbol);

      const currentPrice = ticker?.trade_price ?? position.entryPrice;

      const profitRate =
        ((currentPrice - position.entryPrice) / position.entryPrice) * 100;

      const profitKrw =
        (currentPrice - position.entryPrice) * position.quantity;

      return {
        ...position,
        currentPrice,
        profitRate: Number(profitRate.toFixed(2)),
        profitKrw: Math.round(profitKrw),
      };
    });

    return NextResponse.json({
      success: true,
      updatedAt: new Date().toISOString(),
      positionCount: enrichedPositions.length,
      positions: enrichedPositions,
      riskStatus: riskManager.getRiskStatus(),
    });
  } catch (error: any) {
    console.error("Positions API 오류", error);

    return NextResponse.json(
      {
        success: false,
        error: error.message ?? "포지션 조회 실패",
      },
      { status: 500 }
    );
  }
}