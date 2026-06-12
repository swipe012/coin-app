export function marketCondition(
  coins: any[]
) {
  if (!coins.length) {
    return "SIDE";
  }

  let upCount = 0;

  let downCount = 0;

  for (const coin of coins) {
    const change =
      (coin.change || 0) *
      100;

    if (change >= 0.5) {
      upCount++;
    }

    if (change <= -0.5) {
      downCount++;
    }
  }

  const total =
    coins.length;

  const upRatio =
    (upCount / total) *
    100;

  const downRatio =
    (downCount / total) *
    100;

  // 상승장

  if (upRatio >= 55) {
    return "BULL";
  }

  // 하락장

  if (downRatio >= 45) {
    return "BEAR";
  }

  return "SIDE";
}