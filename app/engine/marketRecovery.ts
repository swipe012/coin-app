export function detectMarketRecovery(
  coins: any[]
) {
  if (
    !coins ||
    coins.length === 0
  ) {
    return false;
  }

  let strong = 0;

  for (const coin of coins) {
    const change =
      (coin.change || 0) *
      100;

    const histogram =
      coin.histogram || 0;

    const power =
      coin.power || 0;

    // =====================
    // 회복 조건
    // =====================

    if (
      change >= 1 &&
      histogram > 0 &&
      power >= 60
    ) {
      strong++;
    }
  }

  const ratio =
    (strong /
      coins.length) *
    100;

  // =====================
  // 시장 회복 감지
  // =====================

  return ratio >= 20;
}