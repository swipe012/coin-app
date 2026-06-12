export function detectVolumeCluster(
  volumes: number[]
) {
  if (
    !volumes ||
    volumes.length < 5
  ) {
    return false;
  }

  const recent =
    volumes.slice(-5);

  let spike = 0;

  for (const v of recent) {
    if (v > recent[0] * 1.5) {
      spike++;
    }
  }

  // =====================
  // 거래량 군집 발생
  // =====================

  if (spike >= 3) {
    return true;
  }

  return false;
}