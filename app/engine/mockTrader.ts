type MockPosition = {
  entryPrice: number;
  amount: number;
  highestPrice: number;
};

let currentPosition:
  | MockPosition
  | null = null;

export function mockBuy(
  price: number,
  amount: number
) {

  if (currentPosition) {

    console.log(
      "이미 포지션 있음"
    );

    return;
  }

  currentPosition = {
    entryPrice: price,
    amount,
    highestPrice:
      price,
  };

  console.log(
    `[MOCK BUY]
가격: ${price}
수량: ${amount}`
  );
}

export function mockSell(
  price: number
) {

  if (!currentPosition) {

    console.log(
      "포지션 없음"
    );

    return;
  }

  const profit =
    getProfitPercent(
      price
    );

  console.log(
    `[MOCK SELL]
현재가: ${price}
수익률: ${profit.toFixed(2)}%`
  );

  currentPosition =
    null;
}

export function getPosition() {
  return currentPosition;
}

export function updateHighestPrice(
  price: number
) {

  if (
    !currentPosition
  ) {
    return;
  }

  if (
    price >
    currentPosition.highestPrice
  ) {

    currentPosition.highestPrice =
      price;
  }
}

export function getProfitPercent(
  currentPrice: number
) {

  if (
    !currentPosition
  ) {
    return 0;
  }

  return (
    ((currentPrice -
      currentPosition.entryPrice) /
      currentPosition.entryPrice) *
    100
  );
}

export function getHighestPrice() {

  if (
    !currentPosition
  ) {
    return 0;
  }

  return currentPosition.highestPrice;
}