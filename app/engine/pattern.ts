export function detectBullPattern(
  prices: number[]
) {
  if (
    !prices ||
    prices.length < 6
  ) {
    return false;
  }

  const recent =
    prices.slice(-6);

  let higherLow = 0;

  for (
    let i = 1;
    i < recent.length;
    i++
  ) {
    if (
      recent[i] >=
      recent[i - 1] * 0.997
    ) {
      higherLow++;
    }
  }

  // 저점 상승 패턴

  if (higherLow >= 4) {
    return true;
  }

  return false;
}