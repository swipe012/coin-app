import { NextResponse } from "next/server";
import { runAITrader } from "../../engine/aiTrader";
import { executeOrderBySignal } from "../../engine/orderEngine";
import { applyPriorityFilter } from "../../engine/multiCoinPriority";
import { loadPositions } from "../../engine/positionStore";
import { strategyConfig } from "../../engine/strategyConfig";

export const dynamic = "force-dynamic";

const MARKETS = [
  "KRW-BTC",
  "KRW-ETH",
  "KRW-XRP",
  "KRW-SOL",
  "KRW-ONDO",
  "KRW-SUI",
];

async function fetchTickers() {
  const res = await fetch(
    `https://api.upbit.com/v1/ticker?markets=${MARKETS.join(",")}`,
    {
      cache: "no-store",
    }
  );

  if (!res.ok) {
    throw new Error("업비트 현재가 조회 실패");
  }

  return res.json();
}

async function fetchCandles(market: string) {
  const res = await fetch(
    `https://api.upbit.com/v1/candles/minutes/1?market=${market}&count=100`,
    {
      cache: "no-store",
    }
  );

  if (!res.ok) {
    throw new Error(`${market} 캔들 조회 실패`);
  }

  const candles = await res.json();
  const reversed = candles.slice().reverse();

  return {
    closes: reversed.map((item: any) => item.trade_price),
    volumes: reversed.map((item: any) => item.candle_acc_trade_volume),
  };
}

export async function GET() {
  try {
    const tickers = await fetchTickers();
    const results = [];

    for (const ticker of tickers) {
      const candles = await fetchCandles(ticker.market);

      const aiResult = await runAITrader(
        {
          code: ticker.market,
          trade_price: ticker.trade_price,
          signed_change_rate: ticker.signed_change_rate,
          acc_trade_price_24h: ticker.acc_trade_price_24h,
        },
        candles
      );

      results.push({
        code: ticker.market,
        trade_price: ticker.trade_price,
        volume: ticker.acc_trade_price_24h,
        ...aiResult,
      });
    }

    const priorityResults = applyPriorityFilter(results);

    const storedPositions = loadPositions().filter(
      (item) => item.symbol !== "KRW-TEST"
    );

    const heldMarkets = new Set(storedPositions.map((item) => item.symbol));

    const executableSignals = priorityResults.filter((item) => {
      if (item.signal === "BUY") {
        return item.canEnter === true;
      }

      if (item.signal === "SELL") {
        return heldMarkets.has(item.code);
      }

      return false;
    });

    const orders = [];

    for (const signal of executableSignals) {
      const orderResult = await executeOrderBySignal(signal);
      orders.push(orderResult);
    }

    return NextResponse.json({
      success: true,
      updatedAt: new Date().toISOString(),
      maxEntryCoins: strategyConfig.maxEntryCoins,
      heldMarkets: Array.from(heldMarkets),
      results: priorityResults,
      executableSignals: executableSignals.map((item) => ({
        code: item.code,
        signal: item.signal,
        reason: item.reason,
      })),
      orders,
    });
  } catch (error: any) {
    console.error("Scanner API 오류", error);

    return NextResponse.json(
      {
        success: false,
        error: error.message ?? "스캐너 오류",
      },
      { status: 500 }
    );
  }
}