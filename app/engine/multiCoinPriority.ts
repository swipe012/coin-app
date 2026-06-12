import { strategyConfig } from "./strategyConfig";

export type TraderResult = {
  code: string;
  signal: "BUY" | "HOLD" | "SELL" | "WAIT" | "ERROR" | string;
  score: number;
  rsi: number;
  marketState: "BULL" | "BEAR" | "UNKNOWN" | string;
  reason: string;
  trade_price?: number;
  volume?: number;
};

export type PriorityResult = TraderResult & {
  rank: number;
  priorityScore: number;
  canEnter: boolean;
  priorityReason: string;
};

export function selectTopBuyCandidates(
  results: TraderResult[]
): PriorityResult[] {
  const buyCandidates = results
    .filter((item) => item.signal === "BUY")
    .filter((item) => item.score >= strategyConfig.minBuyScore)
    .filter((item) =>
      strategyConfig.blockBearMarketBuy ? item.marketState === "BULL" : true
    )
    .filter(
      (item) =>
        item.rsi >= strategyConfig.minBuyRsi &&
        item.rsi <= strategyConfig.maxBuyRsi
    )
    .map((item) => {
      const rsiBonus =
        item.rsi >= 45 && item.rsi <= 62 ? 5 : item.rsi > 70 ? -10 : 0;

      const marketBonus = item.marketState === "BULL" ? 10 : 0;

      const priorityScore = item.score + rsiBonus + marketBonus;

      return {
        ...item,
        priorityScore,
      };
    })
    .sort((a, b) => b.priorityScore - a.priorityScore);

  return buyCandidates.map((item, index) => {
    const canEnter = index < strategyConfig.maxEntryCoins;

    return {
      ...item,
      rank: index + 1,
      canEnter,
      priorityReason: canEnter
        ? `진입 허용 TOP ${index + 1}`
        : "우선순위 밀림으로 진입 차단",
    };
  });
}

export function applyPriorityFilter(
  results: TraderResult[]
): PriorityResult[] {
  const topBuyList = selectTopBuyCandidates(results);

  return results.map((item) => {
    const selected = topBuyList.find((buy) => buy.code === item.code);

    if (selected) {
      return selected;
    }

    return {
      ...item,
      rank: 999,
      priorityScore: item.score,
      canEnter: false,
      priorityReason:
        item.signal === "BUY"
          ? "매수 신호는 있으나 전략 우선순위 제외"
          : "매수 대상 아님",
    };
  });
}