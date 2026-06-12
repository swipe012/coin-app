type MarketInfo = {
  market: string;
  volume: number;
  changeRate: number;
};

export function scanMarkets(
  markets: MarketInfo[]
) {

  // 거래량 정렬
  const volumeSorted =
    [...markets].sort(
      (
        a,
        b
      ) =>
        b.volume -
        a.volume
    );

  // 상승률 정렬
  const changeSorted =
    [...markets].sort(
      (
        a,
        b
      ) =>
        b.changeRate -
        a.changeRate
    );

  // 거래량 상위
  const topVolume =
    volumeSorted
      .slice(0, 10)
      .map(
        (
          m
        ) => m.market
      );

  // 상승률 상위
  const topChange =
    changeSorted
      .slice(0, 10)
      .map(
        (
          m
        ) => m.market
      );

  // 중복 제거
  const finalTargets =
    Array.from(
      new Set([
        ...topVolume,
        ...topChange,
      ])
    );

  return finalTargets;
}