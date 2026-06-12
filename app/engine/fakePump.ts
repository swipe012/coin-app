export function detectFakePump(
  coin: any
) {
  // =====================
  // 과열 RSI
  // =====================

  if (coin.rsi >= 78) {
    return true;
  }

  // =====================
  // 너무 급등
  // =====================

  const change =
    (coin.change || 0) *
    100;

  if (change >= 6) {
    return true;
  }

  // =====================
  // 체결강도 급락
  // =====================

  const history =
    coin.powerHistory ||
    [];

  if (
    history.length >= 5
  ) {
    const recent =
      history.slice(-5);

    const first =
      recent[0];

    const last =
      recent[
        recent.length -
          1
      ];

    // 체결강도 하락

    if (
      first - last >=
      40
    ) {
      return true;
    }
  }

  return false;
}