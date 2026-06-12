export function detectLiveSignal(
  coin: any
) {
  const score =
    coin.score || 0;

  const rsi =
    coin.rsi || 0;

  const histogram =
    coin.histogram || 0;

  const power =
    coin.power || 0;

  const volumeRatio =
    coin.volumeRatio || 0;

  // =====================
  // 초강력 매수
  // =====================

  if (
    score >= 180 &&
    histogram > 0 &&
    power >= 80 &&
    volumeRatio >= 2 &&
    rsi >= 50 &&
    rsi <= 68
  ) {
    return {
      signal:
        "STRONG_BUY",

      message:
        "초강력 매수 시그널",
    };
  }

  // =====================
  // 일반 매수
  // =====================

  if (
    score >= 120 &&
    histogram > 0 &&
    power >= 60
  ) {
    return {
      signal: "BUY",

      message:
        "매수 가능 구간",
    };
  }

  // =====================
  // 위험
  // =====================

  if (
    rsi >= 75 ||
    histogram < 0
  ) {
    return {
      signal: "DANGER",

      message:
        "위험 구간",
    };
  }

  return {
    signal: "WAIT",

    message:
      "관망",
  };
}