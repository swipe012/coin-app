let stats = {
  total: 0,

  win: 0,

  lose: 0,
};

export function updateWinRate(
  profit: number
) {
  stats.total++;

  if (profit > 0) {
    stats.win++;
  } else {
    stats.lose++;
  }
}

export function getWinRate() {
  const rate =
    stats.total === 0
      ? 0
      : (stats.win /
          stats.total) *
        100;

  return {
    total:
      stats.total,

    win: stats.win,

    lose: stats.lose,

    rate:
      Math.round(rate),
  };
}

export function resetWinRate() {
  stats = {
    total: 0,

    win: 0,

    lose: 0,
  };
}