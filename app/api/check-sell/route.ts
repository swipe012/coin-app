import { NextResponse } from "next/server";
import { loadPositions } from "../../engine/positionStore";
import { evaluateSell, syncHighestPrices } from "../../engine/sellEngine";
import { executeOrderBySignal } from "../../engine/orderEngine";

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
    const positions = loadPositions();

    if (positions.length === 0) {
      return NextResponse.json({
        success: true,
        message: "보유 포지션 없음",
        results: [],
      });
    }

    const validPositions = positions.filter(
      (item) => item.symbol.startsWith("KRW-") && item.symbol !== "KRW-TEST"
    );

    if (validPositions.length === 0) {
      return NextResponse.json({
        success: true,
        message: "업비트 조회 가능한 포지션 없음",
        results: [],
      });
    }

    const markets = validPositions.map((item) => item.symbol);
    const tickers = await fetchTicker(markets);

    const priceMap: Record<string, number> = {};

    for (const ticker of tickers) {
      priceMap[ticker.market] = ticker.trade_price;
    }

    const syncedPositions = syncHighestPrices(priceMap);

    const results = await Promise.all(
      syncedPositions
        .filter(
          (item) => item.symbol.startsWith("KRW-") && item.symbol !== "KRW-TEST"
        )
        .map(async (position) => {
          const currentPrice = priceMap[position.symbol];

          if (!currentPrice) {
            return {
              symbol: position.symbol,
              action: "HOLD",
              reason: "현재가 조회 실패 또는 테스트 마켓",
            };
          }

          const decision = evaluateSell(position, currentPrice);

          if (decision.action !== "SELL") {
            return decision;
          }

          const order = await executeOrderBySignal({
            code: decision.symbol,
            signal: "SELL",
            score: 0,
            rsi: 0,
            marketState: "UNKNOWN",
            reason: decision.reason,
            trade_price: currentPrice,
          });

          return {
            ...decision,
            order,
          };
        })
    );

    return NextResponse.json({
      success: true,
      updatedAt: new Date().toISOString(),
      results,
    });
  } catch (error: any) {
    console.error("Check Sell API 오류", error);

    return NextResponse.json(
      {
        success: false,
        error: error.message ?? "매도 체크 실패",
      },
      { status: 500 }
    );
  }
}