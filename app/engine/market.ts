export function detectMarketState(
  coins: any[]
) {
  if (!coins.length) {
    return "SIDEWAYS";
  }

  const avgChange =
    coins.reduce(
      (
        acc,
        coin
      ) =>
        acc +
        (coin.change ||
          0),

      0
    ) / coins.length;

  const strongCoins =
    coins.filter(
      (coin) =>
        coin.score >= 80
    ).length;

  // =====================
  // 상승장
  // =====================

  if (
    avgChange >= 0.015 &&
    strongCoins >= 3
  ) {
    return "BULL";
  }

  // =====================
  // 하락장
  // =====================

  if (
    avgChange <=
    -0.015
  ) {
    return "BEAR";
  }

  // =====================
  // 횡보장
  // =====================

  return "SIDEWAYS";
}