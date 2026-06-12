type PositionInput = {

  entryPrice: number;

  currentPrice: number;

  highestPrice: number;
};

export function calculateProfit(
  entryPrice: number,
  currentPrice: number
) {

  return (
    ((currentPrice -
      entryPrice) /
      entryPrice) *
    100
  );
}

export function positionManager({
  entryPrice,
  currentPrice,
  highestPrice,
}: PositionInput) {

  const profitPercent =
    calculateProfit(
      entryPrice,
      currentPrice
    );

  // 손절
  const stopLoss =
    profitPercent <=
    -2;

  // 익절
  const takeProfit =
    profitPercent >=
    5;

  // 트레일링 스탑
  const trailingStop =

    highestPrice >
      entryPrice *

        1.03 &&

    currentPrice <
      highestPrice *

        0.985;

  let message =
    "보유중";

  if (
    stopLoss
  ) {

    message =
      "손절";
  }

  if (
    takeProfit
  ) {

    message =
      "익절";
  }

  if (
    trailingStop
  ) {

    message =
      "트레일링 스탑";
  }

  return {

    stopLoss,

    takeProfit,

    trailingStop,

    profitPercent,

    message,
  };
}