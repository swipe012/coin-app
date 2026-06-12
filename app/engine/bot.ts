import {
  generateSignal,
} from "./signalEngine";

import {
  positionManager,
  calculateProfit,
} from "./positionManager";

import {
  updateHighestPrice,
  getHighestPrice,
} from "./mockTrader";

type Candle = {
  close: number;
  volume: number;
};

export function runBot(
  candles: Candle[],
  entryPrice?: number
) {

  const closes =
    candles.map(
      (
        c
      ) => c.close
    );

  const volumes =
    candles.map(
      (
        c
      ) => c.volume
    );

  const signal =
    generateSignal(
      closes,
      volumes
    );

  const currentPrice =
    closes[
      closes.length - 1
    ];

  // 포지션 없으면
  if (
    !entryPrice
  ) {

    return {
      signal:
        signal.signal,
      score:
        signal.score,
      marketState:
        signal.marketState,
    };
  }

  // 포지션 관리
  updateHighestPrice(
    currentPrice
  );

  const position =
    positionManager({
      entryPrice,
      currentPrice,
      highestPrice:
        getHighestPrice(),
    });

  const profit =
    calculateProfit(
      entryPrice,
      currentPrice
    );

  return {

    signal:
      signal.signal,

    score:
      signal.score,

    marketState:
      signal.marketState,

    position,

    profit,
  };
}