export function detectWhaleEntry(
  powerHistory: number[],
  volumeRatio: number
) {
  if (
    !powerHistory ||
    powerHistory.length < 5
  ) {
    return false;
  }

  const recent =
    powerHistory.slice(-5);

  const avg =
    recent.reduce(
      (a, b) => a + b,
      0
    ) / recent.length;

  // 체결강도 평균 높고
  // 거래량 동반 상승

  if (
    avg >= 75 &&
    volumeRatio >= 1.8
  ) {
    return true;
  }

  return false;
}