import {
  RSI,
  MACD,
  EMA,
} from "technicalindicators";

export function generateSignal(
  closes: number[],
  volumes: number[]
) {
  if (
    closes.length < 60 ||
    volumes.length < 60
  ) {
    return {
      signal: "HOLD",
      score: 0,
      marketState: "UNKNOWN",
      indicators: {
        rsi: 50,
        macd: 0,
        macdSignal: 0,
        volumeExplosion: false,
        fakePump: false,
      },
    };
  }

  const latest =
    closes[closes.length - 1];

  const prev =
    closes[closes.length - 2];

  const price5Ago =
    closes[closes.length - 6];

  const recentHigh20 =
    Math.max(...closes.slice(-20));

  const rsiValues = RSI.calculate({
    values: closes,
    period: 14,
  });

  const rsi =
    rsiValues[rsiValues.length - 1] ?? 50;

  const macdValues = MACD.calculate({
    values: closes,
    fastPeriod: 12,
    slowPeriod: 26,
    signalPeriod: 9,
    SimpleMAOscillator: false,
    SimpleMASignal: false,
  });

  const macd =
    macdValues[macdValues.length - 1];

  const ema20 = EMA.calculate({
    values: closes,
    period: 20,
  });

  const ema50 = EMA.calculate({
    values: closes,
    period: 50,
  });

  const ema20Now =
    ema20[ema20.length - 1];

  const ema50Now =
    ema50[ema50.length - 1];

  const recentVolume =
    volumes[volumes.length - 1];

  const avgVolume =
    volumes
      .slice(-20)
      .reduce((a, b) => a + b, 0) / 20;

  const volumeExplosion =
    recentVolume > avgVolume * 1.8;

  const recentPump =
    ((latest - price5Ago) / price5Ago) * 100;

  const bearishTurn =
    latest < prev;

  const breakout =
    latest >= recentHigh20 * 0.995;

  const fakePump =
    recentPump > 4 && bearishTurn;

  const bullMarket =
    ema20Now > ema50Now;

  const bearMarket =
    ema20Now < ema50Now;

  let score = 0;

  if (bullMarket) score += 25;
  if (latest > ema20Now) score += 10;

  if (
    macd &&
    macd.MACD > macd.signal
  ) {
    score += 20;
  }

  if (
    rsi >= 42 &&
    rsi <= 68
  ) {
    score += 20;
  }

  if (volumeExplosion) score += 25;
  if (breakout) score += 15;

  if (rsi > 78) score -= 35;
  if (fakePump) score -= 50;
  if (bearMarket) score -= 25;
  if (recentPump > 7) score -= 25;

  let signal = "HOLD";

  if (
    score >= 80 &&
    bullMarket &&
    volumeExplosion &&
    breakout &&
    !fakePump &&
    rsi < 75
  ) {
    signal = "BUY";
  }

  if (
    score <= 20 ||
    rsi > 78 ||
    bearMarket
  ) {
    signal = "SELL";
  }

  return {
    signal,
    score,
    marketState: bullMarket
      ? "BULL"
      : bearMarket
        ? "BEAR"
        : "SIDE",
    indicators: {
      rsi,
      macd: macd?.MACD ?? 0,
      macdSignal: macd?.signal ?? 0,
      volumeExplosion,
      fakePump,
      breakout,
      recentPump,
    },
  };
}