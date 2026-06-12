export function shouldForceSell(
  currentPrice: number,
  entryPrice: number
) {
  const profit =
    ((currentPrice -
      entryPrice) /
      entryPrice) *
    100;

  // 손절

  if (profit <= -2) {
    return {
      sell: true,

      reason: "손절",
    };
  }

  // 익절

  if (profit >= 4) {
    return {
      sell: true,

      reason: "익절",
    };
  }

  return {
    sell: false,

    reason: "",
  };
}