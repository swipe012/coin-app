export function detectMarketPulse(
  coins: any[]
) {
  if (
    !coins ||
    coins.length === 0
  ) {
    return "NORMAL";
  }

  let up = 0;

  let down = 0;

  for (const coin of coins) {
    const change =
      (coin.change || 0) *
      100;

    if (change >= 1) {
      up++;
    }

    if (change <= -1) {
      down++;
    }
  }

  const total =
    coins.length;

  const upRatio =
    (up / total) * 100;

  const downRatio =
    (down / total) * 100;

  // =====================
  // 시장 강세
  // =====================

  if (upRatio >= 45) {
    return "BULL";
  }

  // =====================
  // 시장 약세
  // =====================

  if (downRatio >= 45) {
    return "BEAR";
  }

  return "NORMAL";
}