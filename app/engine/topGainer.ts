export function detectTopGainer(
  coin: any,
  coins: any[]
) {
  if (
    !coins ||
    coins.length === 0
  ) {
    return false;
  }

  const sorted =
    [...coins].sort(
      (a, b) =>
        (b.change || 0) -
        (a.change || 0)
    );

  const top3 =
    sorted.slice(0, 3);

  const exists =
    top3.find(
      (c) =>
        c.market ===
        coin.market
    );

  if (exists) {
    return true;
  }

  return false;
}