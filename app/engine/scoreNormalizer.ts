export function normalizeScore(
  score: number
) {
  // 최소값 제한

  if (score < 0) {
    return 0;
  }

  // 최대값 제한

  if (score > 300) {
    return 300;
  }

  return Math.round(
    score
  );
}