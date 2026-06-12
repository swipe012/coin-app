export function detectMarketCrash(
  coins: any[]
) {
  if (
    !coins ||
    coins.length === 0
  ) {
    return false;
  }

  let danger = 0;

  for (const coin of coins) {
    const change =
      (coin.change || 0) *
      100;

    const histogram =
      coin.histogram || 0;

    const power =
      coin.power || 0;

    // =====================
    // 급락 조건
    // =====================

    if (
      change <= -2 &&
      histogram < 0 &&
      power < 45
    ) {
      danger++;
    }
  }

  const ratio =
    (danger /
      coins.length) *
    100;

  // =====================
  // 시장 붕괴 감지
  // =====================

  return ratio >= 35;
}