export function detectTrendStrength(
  coin: any
) {
  const ema20 =
    coin.ema20 || 0;

  const ema50 =
    coin.ema50 || 0;

  const price =
    coin.price || 0;

  // =====================
  // 강한 상승 추세
  // =====================

  if (
    price > ema20 &&
    ema20 > ema50
  ) {
    return "STRONG_UP";
  }

  // =====================
  // 약한 상승
  // =====================

  if (price > ema20) {
    return "UP";
  }

  // =====================
  // 하락
  // =====================

  return "DOWN";
}