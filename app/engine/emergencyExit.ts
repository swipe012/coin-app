export function detectEmergencyExit(
  coin: any,
  entryPrice: number
) {
  const current =
    coin.price || 0;

  const power =
    coin.power || 0;

  const hist =
    coin.histogram || 0;

  const change =
    ((current -
      entryPrice) /
      entryPrice) *
    100;

  // =====================
  // 급락 긴급탈출
  // =====================

  // 체결강도 붕괴
  // MACD 음수
  // -2% 이상 손실

  if (
    power <= 35 &&
    hist < 0 &&
    change <= -2
  ) {
    return true;
  }

  return false;
}