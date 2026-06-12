let todayLoss = 0;

const DAILY_LIMIT = -5;

// -5%

export function addTodayLoss(
  profitPercent: number
) {

  todayLoss +=
    profitPercent;
}

export function canTradeToday() {

  return (
    todayLoss >
    DAILY_LIMIT
  );
}

export function getTodayLoss() {

  return todayLoss;
}

export function resetTodayLoss() {

  todayLoss = 0;
}