const blockedCoins =
  new Map<
    string,
    number
  >();

export function blockReentry(
  market: string
) {
  blockedCoins.set(
    market,
    Date.now()
  );
}

export function canReenter(
  market: string
) {
  const last =
    blockedCoins.get(
      market
    );

  if (!last) {
    return true;
  }

  const diff =
    Date.now() - last;

  // 5분 재진입 금지

  if (
    diff <
    1000 * 60 * 5
  ) {
    return false;
  }

  return true;
}