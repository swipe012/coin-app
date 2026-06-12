type TradeData = {
  market: string;

  profit: number;

  score: number;

  reason: string;
};

let learningData:
  TradeData[] = [];

export function addLearningData(
  data: TradeData
) {
  learningData.push(
    data
  );

  if (
    learningData.length >
    300
  ) {
    learningData =
      learningData.slice(
        -300
      );
  }
}

export function getLearningData() {
  return learningData;
}

export function getBestScoreRange() {
  if (
    learningData.length === 0
  ) {
    return {
      min: 120,

      max: 300,
    };
  }

  const success =
    learningData.filter(
      (d) =>
        d.profit > 0
    );

  if (
    success.length === 0
  ) {
    return {
      min: 120,

      max: 300,
    };
  }

  const scores =
    success.map(
      (d) => d.score
    );

  return {
    min: Math.min(
      ...scores
    ),

    max: Math.max(
      ...scores
    ),
  };
}