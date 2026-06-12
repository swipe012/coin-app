export function shouldProtectProfit(
  currentPrice: number,
  entryPrice: number,
  highestPrice: number
) {
  const profit =
    ((currentPrice -
      entryPrice) /
      entryPrice) *
    100;

  const pullback =
    ((highestPrice -
      currentPrice) /
      highestPrice) *
    100;

  // =====================
  // 수익 보호 청산
  // =====================

  // 3% 이상 먹었는데
  // 1% 이상 밀리면 청산

  if (
    profit >= 3 &&
    pullback >= 1
  ) {
    return true;
  }

  // 5% 이상 먹었는데
  // 1.5% 이상 밀리면 청산

  if (
    profit >= 5 &&
    pullback >= 1.5
  ) {
    return true;
  }

  return false;
}