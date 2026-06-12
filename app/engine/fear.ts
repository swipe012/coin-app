export function detectFearDump(
  prices: number[]
) {
  if (
    !prices ||
    prices.length < 5
  ) {
    return false;
  }

  const latest =
    prices[
      prices.length - 1
    ];

  const prev =
    prices[
      prices.length - 5
    ];

  const drop =
    ((prev - latest) /
      prev) *
    100;

  // 5캔들 기준 4% 이상 급락

  if (drop >= 4) {
    return true;
  }

  return false;
}