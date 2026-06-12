import { NextResponse } from "next/server";

import {
  RSI,
  MACD,
  EMA,
} from "technicalindicators";

export const dynamic =
  "force-dynamic";

// =====================
// 캔들 조회
// =====================

async function fetchCandles(
  market: string
) {
  try {
    const res =
      await fetch(
        `https://api.upbit.com/v1/candles/minutes/1?market=${market}&count=200`,
        {
          cache:
            "no-store",
        }
      );

    return await res.json();
  } catch {
    return [];
  }
}

// =====================
// 코인 분석
// =====================

async function analyzeCoin(
  market: string
) {
  try {
    const candles =
      await fetchCandles(
        market
      );

    if (
      !candles ||
      candles.length < 50
    ) {
      return null;
    }

    const reversed =
      [...candles].reverse();

    const closes =
      reversed.map(
        (c: any) =>
          c.trade_price
      );

    const volumes =
      reversed.map(
        (c: any) =>
          c.candle_acc_trade_volume
      );

    // =====================
    // RSI
    // =====================

    const rsi =
      RSI.calculate({
        values: closes,

        period: 14,
      });

    const currentRSI =
      rsi[
        rsi.length - 1
      ] || 50;

    // =====================
    // EMA
    // =====================

    const ema20 =
      EMA.calculate({
        values: closes,

        period: 20,
      });

    const ema50 =
      EMA.calculate({
        values: closes,

        period: 50,
      });

    // =====================
    // MACD
    // =====================

    const macd =
      MACD.calculate({
        values: closes,

        fastPeriod: 12,

        slowPeriod: 26,

        signalPeriod: 9,

        SimpleMAOscillator:
          false,

        SimpleMASignal:
          false,
      });

    const currentMACD =
      macd[
        macd.length - 1
      ];

    // =====================
    // 거래량 비율
    // =====================

    const currentVolume =
      volumes[
        volumes.length - 1
      ] || 0;

    const avgVolume =
      volumes.reduce(
        (
          a: number,
          b: number
        ) => a + b,
        0
      ) / volumes.length;

    const volumeRatio =
      avgVolume === 0
        ? 1
        : currentVolume /
          avgVolume;

    // =====================
    // 변동성
    // =====================

    const recent =
      reversed.slice(-10);

    let volatility = 0;

    for (const c of recent) {
      volatility +=
        ((c.high_price -
          c.low_price) /
          c.low_price) *
        100;
    }

    volatility =
      volatility / 10;

    // =====================
    // 체결강도 가상값
    // =====================

    let power = 50;

    if (
      currentMACD?.histogram >
      0
    ) {
      power += 15;
    }

    if (
      volumeRatio > 1.5
    ) {
      power += 15;
    }

    if (
      currentRSI >= 45 &&
      currentRSI <= 65
    ) {
      power += 10;
    }

    // =====================
    // 점수 계산
    // =====================

    let score = 0;

    if (
      ema20[
        ema20.length - 1
      ] >
      ema50[
        ema50.length - 1
      ]
    ) {
      score += 40;
    }

    if (
      currentMACD?.histogram >
      0
    ) {
      score += 35;
    }

    if (
      currentRSI >= 45 &&
      currentRSI <= 65
    ) {
      score += 25;
    }

    if (
      volumeRatio >= 1.5
    ) {
      score += 30;
    }

    if (
      power >= 70
    ) {
      score += 25;
    }

    // =====================
    // 반환
    // =====================

    return {
      market,

      price:
        closes[
          closes.length - 1
        ],

      rsi: currentRSI,

      histogram:
        currentMACD
          ?.histogram || 0,

      volumeRatio,

      volatility,

      power,

      score,

      change:
        candles[0]
          ?.change_rate || 0,

      candleHistory:
        reversed,

      volumeHistory:
        volumes,

      powerHistory:
        Array(30).fill(
          power
        ),

      bidSize: power,

      askSize:
        100 - power,
    };
  } catch {
    return null;
  }
}

// =====================
// GET
// =====================

export async function GET() {
  try {
    // =====================
    // 마켓 조회
    // =====================

    const marketRes =
      await fetch(
        "https://api.upbit.com/v1/market/all",
        {
          cache:
            "no-store",
        }
      );

    const markets =
      await marketRes.json();

    // =====================
    // KRW 코인만
    // =====================

    const krwMarkets =
      markets
        .filter(
          (m: any) =>
            m.market.startsWith(
              "KRW-"
            )
        )
        .slice(0, 25);

    // =====================
    // 분석
    // =====================

    const analyzed =
      await Promise.all(
        krwMarkets.map(
          (coin: any) =>
            analyzeCoin(
              coin.market
            )
        )
      );

    const filtered =
      analyzed.filter(
        Boolean
      );

    // =====================
    // 점수 정렬
    // =====================

    filtered.sort(
      (a: any, b: any) =>
        b.score - a.score
    );

    return NextResponse.json(
      filtered
    );
  } catch (error) {
    return NextResponse.json(
      []
    );
  }
}