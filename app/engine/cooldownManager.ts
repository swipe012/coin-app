const cooldownMap:
  Record<
    string,
    number
  > = {};

const COOLDOWN_TIME =
  1000 * 60 * 10;

// 10분

export function setCooldown(
  market: string
) {

  cooldownMap[
    market
  ] = Date.now();
}

export function isCooldown(
  market: string
) {

  const lastTrade =
    cooldownMap[
      market
    ];

  if (
    !lastTrade
  ) {

    return false;
  }

  const diff =
    Date.now() -
    lastTrade;

  return (
    diff <
    COOLDOWN_TIME
  );
}

export function getCooldownRemain(
  market: string
) {

  const lastTrade =
    cooldownMap[
      market
    ];

  if (
    !lastTrade
  ) {

    return 0;
  }

  const remain =
    COOLDOWN_TIME -
    (
      Date.now() -
      lastTrade
    );

  return Math.max(
    0,
    Math.floor(
      remain / 1000
    )
  );
}