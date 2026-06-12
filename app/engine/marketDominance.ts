export function detectMarketDominance(
  coins: any[]
) {
  if (
    !coins ||
    coins.length === 0
  ) {
    return "NORMAL";
  }

  let strong = 0;

  for (const coin of coins) {
    const score =
      coin.score || 0;

    if (score >= 130) {
      strong++;
    }
  }

  const ratio =
    (strong /
      coins.length) *
    100;

  // =====================
  // 시장 전체 강세
  // =====================

  if (ratio >= 25) {
    return "SUPER_BULL";
  }

  // =====================
  // 일반 강세
  // =====================

  if (ratio >= 12) {
    return "BULL";
  }

  // =====================
  // 약세
  // =====================

  if (ratio <= 3) {
    return "BEAR";
  }

  return "NORMAL";
}