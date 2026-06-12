export function trailingStopCheck(
  currentPrice: number,
  highestPrice: number
) {
  const dropRate =
    ((highestPrice -
      currentPrice) /
      highestPrice) *
    100;

  // 최고점 대비 1.2% 하락시 매도

  if (dropRate >= 1.2) {
    return true;
  }

  return false;
}