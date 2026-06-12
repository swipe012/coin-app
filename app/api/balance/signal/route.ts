import {
  RSI,
  MACD,
  OBV,
} from "technicalindicators";

export async function GET() {
  try {
    const response =
      await fetch(
        "https://api.upbit.com/v1/candles/minutes/1?market=KRW-BTC&count=100"
      );

    const data =
      await response.json();

    const closes =
      data
        .map(
          (c: any) =>
            c.trade_price
        )
        .reverse();

    const volumes =
      data
        .map(
          (c: any) =>
            c.candle_acc_trade_volume
        )
        .reverse();

    const rsi =
      RSI.calculate({
        values: closes,
        period: 14,
      });

    const macd =
      MACD.calculate({
        values: closes,
        fastPeriod: 12,
        slowPeriod: 26,
        signalPeriod: 9,
        SimpleMAOscillator: false,
        SimpleMASignal: false,
      });

    const obv =
      OBV.calculate({
        close: closes,
        volume: volumes,
      });

    const lastRSI =
      rsi[rsi.length - 1];

    const lastMACD =
      macd[macd.length - 1];

    const lastOBV =
      obv[obv.length - 1];

    let score = 50;

    if (lastRSI < 35)
      score += 15;

    if (
      lastMACD.histogram > 0
    )
      score += 20;

    if (
      lastOBV >
      obv[obv.length - 5]
    )
      score += 15;

    return Response.json({
      price:
        closes[
          closes.length - 1
        ],

      rsi: Number(
        lastRSI.toFixed(2)
      ),

      macd: Number(
        lastMACD.MACD.toFixed(
          2
        )
      ),

      histogram: Number(
        lastMACD.histogram.toFixed(
          2
        )
      ),

      obv: Math.floor(
        lastOBV
      ),

      aiScore: score,
    });
  } catch (err: any) {
    return Response.json({
      error: err.message,
    });
  }
}