export function detectTrend(
  prices: number[]
) {
  if (
    !prices ||
    prices.length < 10
  ) {
    return "SIDE";
  }

  const short =
    prices
      .slice(-5)
      .reduce(
        (a, b) => a + b,
        0
      ) / 5;

  const long =
    prices
      .slice(-10)
      .reduce(
        (a, b) => a + b,
        0
      ) / 10;

  // 강한 상승추세

  if (short > long * 1.01) {
    return "SUPER_UP";
  }

  // 하락추세

  if (short < long * 0.99) {
    return "DOWN";
  }

  return "SIDE";
}