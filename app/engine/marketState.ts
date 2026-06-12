import {
  EMA,
} from "technicalindicators";

export type MarketState =

  | "BULL"
  | "SIDE"
  | "BEAR";

export function detectMarketState(
  closes: number[]
): MarketState {

  if (
    closes.length < 100
  ) {

    return "SIDE";
  }

  const ema20 =
    EMA.calculate({
      values: closes,
      period: 20,
    });

  const ema50 =
    EMA.calculate({
      values: closes,
      period: 50,
    });

  const latest20 =
    ema20[
      ema20.length - 1
    ];

  const latest50 =
    ema50[
      ema50.length - 1
    ];

  const current =
    closes[
      closes.length - 1
    ];

  // 상승장
  if (

    current >
      latest20 &&

    latest20 >
      latest50

  ) {

    return "BULL";
  }

  // 하락장
  if (

    current <
      latest20 &&

    latest20 <
      latest50

  ) {

    return "BEAR";
  }

  // 횡보장
  return "SIDE";
}