export function detectDangerVolatility(
  candles: number[]
) {
  if (
    !candles ||
    candles.length < 5
  ) {
    return false;
  }

  let totalMove = 0;

  for (
    let i = 1;
    i < candles.length;
    i++
  ) {
    const move =
      Math.abs(
        ((candles[i] -
          candles[i - 1]) /
          candles[i - 1]) *
          100
      );

    totalMove += move;
  }

  const avgMove =
    totalMove /
    (candles.length - 1);

  // 평균 변동폭 3% 이상이면 위험

  if (avgMove >= 3) {
    return true;
  }

  return false;
}