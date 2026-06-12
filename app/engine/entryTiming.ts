export function detectPerfectEntry(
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

  const hist =
    coin.histogram || 0;

  // =====================
  // 완벽 진입 타이밍
  // =====================

  // 초입 상승
  // 거래량 증가
  // RSI 건강
  // MACD 양수
  // 체결강도 강함

  if (
    change >= 0.5 &&
    change <= 3 &&
    volume >= 1.5 &&
    rsi >= 45 &&
    rsi <= 65 &&
    hist > 0 &&
    power >= 70
  ) {
    return true;
  }

  return false;
}