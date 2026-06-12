export function detectExitSignal(
  coin: any
) {
  // =====================
  // RSI 과열
  // =====================

  if (coin.rsi >= 78) {
    return {
      sell: true,

      reason:
        "RSI 과열",
    };
  }

  // =====================
  // 체결강도 붕괴
  // =====================

  if (
    (coin.power || 0) <
    45
  ) {
    return {
      sell: true,

      reason:
        "체결강도 붕괴",
    };
  }

  // =====================
  // MACD 음전환
  // =====================

  if (
    coin.histogram < 0
  ) {
    return {
      sell: true,

      reason:
        "MACD 음전환",
    };
  }

  return {
    sell: false,

    reason: "",
  };
}