export function detectVolumeExplosion(
  currentVolume: number,
  averageVolume: number
) {
  if (
    averageVolume <= 0
  ) {
    return false;
  }

  const ratio =
    currentVolume /
    averageVolume;

  // 거래량 2배 이상

  if (ratio >= 2) {
    return true;
  }

  return false;
}