export function detectLeaderCoin(
  coin: any,
  allCoins: any[]
) {
  if (
    !allCoins ||
    allCoins.length === 0
  ) {
    return false;
  }

  const sorted =
    [...allCoins].sort(
      (a, b) =>
        (b.change || 0) -
        (a.change || 0)
    );

  const top5 =
    sorted.slice(0, 5);

  const exists =
    top5.find(
      (c) =>
        c.market ===
        coin.market
    );

  if (exists) {
    return true;
  }

  return false;
}