export function detectPowerTrend(
  powerHistory: number[]
) {
  if (
    !powerHistory ||
    powerHistory.length < 5
  ) {
    return false;
  }

  const recent =
    powerHistory.slice(-5);

  let upCount = 0;

  for (
    let i = 1;
    i < recent.length;
    i++
  ) {
    if (
      recent[i] >
      recent[i - 1]
    ) {
      upCount++;
    }
  }

  // 최근 체결강도 상승 흐름

  if (upCount >= 3) {
    return true;
  }

  return false;
}