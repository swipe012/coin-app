export function detectReversalSignal(
  prices: number[],
  rsi: number
) {
  if (
    !prices ||
    prices.length < 5
  ) {
    return false;
  }

  const recent =
    prices.slice(-5);

  const low =
    Math.min(...recent);

  const current =
    recent[
      recent.length - 1
    ];

  const rebound =
    ((current - low) /
      low) *
    100;

  // 바닥 반등 + RSI 회복

  if (
    rebound >= 1.5 &&
    rsi >= 40 &&
    rsi <= 60
  ) {
    return true;
  }

  return false;
}