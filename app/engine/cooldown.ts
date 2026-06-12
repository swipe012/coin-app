let lastTradeTime = 0;

export function canTrade() {
  const now = Date.now();

  // 20초 쿨다운

  if (
    now - lastTradeTime <
    20000
  ) {
    return false;
  }

  return true;
}

export function updateTradeTime() {
  lastTradeTime =
    Date.now();
}