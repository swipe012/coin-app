export function detectInstitutionFlow(
  coin: any
) {
  const volume =
    coin.volumeRatio || 0;

  const power =
    coin.power || 0;

  const ask =
    coin.askSize || 0;

  const bid =
    coin.bidSize || 0;

  // =====================
  // 기관형 매집 패턴
  // =====================

  // 거래량 증가
  // 체결강도 우세
  // 매수벽 우세

  if (
    volume >= 2 &&
    power >= 75 &&
    bid > ask * 1.3
  ) {
    return true;
  }

  return false;
}