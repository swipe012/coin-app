export function detectFakeBreakout(
  coin: any
) {
  const power =
    coin.power || 0;

  const volume =
    coin.volumeRatio || 0;

  const rsi =
    coin.rsi || 0;

  const change =
    (coin.change || 0) *
    100;

  // =====================
  // 페이크 상승 감지
  // =====================

  // 상승률 높은데
  // 거래량 약하고
  // 체결강도 약하면 위험

  if (
    change >= 3 &&
    volume < 1.2 &&
    power < 50
  ) {
    return true;
  }

  // RSI 과열도 위험

  if (
    change >= 4 &&
    rsi >= 78
  ) {
    return true;
  }

  return false;
}