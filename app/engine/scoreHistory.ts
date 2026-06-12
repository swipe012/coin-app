const scoreMap =
  new Map<
    string,
    number[]
  >();

export function updateScoreHistory(
  market: string,
  score: number
) {
  const prev =
    scoreMap.get(
      market
    ) || [];

  const next = [
    ...prev,
    score,
  ].slice(-10);

  scoreMap.set(
    market,
    next
  );

  return next;
}

export function getScoreMomentum(
  market: string
) {
  const history =
    scoreMap.get(
      market
    ) || [];

  if (
    history.length < 5
  ) {
    return false;
  }

  let up = 0;

  for (
    let i = 1;
    i < history.length;
    i++
  ) {
    if (
      history[i] >
      history[i - 1]
    ) {
      up++;
    }
  }

  // 점수 상승 흐름

  if (up >= 4) {
    return true;
  }

  return false;
}