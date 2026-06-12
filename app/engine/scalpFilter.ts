export function scalpFilter(
  coin: any
) {
  const change =
    (coin.change || 0) *
    100;

  const volume =
    coin.volumeRatio || 0;

  const power =
    coin.power || 0;

  const rsi =
    coin.rsi || 0;

  // =====================
  // 초단타 최적화 필터
  // =====================

  // 너무 안 움직이면 제외

  if (change < 0.5) {
    return false;
  }

  // 너무 급등하면 제외

  if (change > 5) {
    return false;
  }

  // 거래량 부족

  if (volume < 1.5) {
    return false;
  }

  // 체결강도 부족

  if (power < 65) {
    return false;
  }

  // RSI 과열

  if (rsi >= 75) {
    return false;
  }

  return true;
}