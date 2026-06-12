export function detectSmartMoney(
  coin: any
) {
  const power =
    coin.power || 0;

  const volume =
    coin.volumeRatio || 0;

  const rsi =
    coin.rsi || 0;

  const hist =
    coin.histogram || 0;

  // =====================
  // 스마트머니 패턴
  // =====================

  // 거래량 증가
  // 체결강도 강함
  // RSI 과열 전
  // MACD 양수

  if (
    volume >= 1.8 &&
    power >= 80 &&
    rsi >= 45 &&
    rsi <= 65 &&
    hist > 0
  ) {
    return true;
  }

  return false;
}