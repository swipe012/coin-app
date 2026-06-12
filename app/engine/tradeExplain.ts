export type TradeExplainInput = {
  score: number;
  rsi: number;
  marketState: string;
  volumeExplosion: boolean;
  fakePump: boolean;
  entryFilterPassed: boolean;
  entryFilterReason?: string;
};

export function buildTradeExplain(input: TradeExplainInput) {
  const details: string[] = [];

  details.push(`AI점수:${input.score}`);
  details.push(`RSI:${input.rsi.toFixed(2)}`);
  details.push(`시장:${input.marketState}`);

  if (input.volumeExplosion) {
    details.push("거래량폭증:있음");
  } else {
    details.push("거래량폭증:없음");
  }

  if (input.fakePump) {
    details.push("가짜펌핑:감지");
  } else {
    details.push("가짜펌핑:없음");
  }

  if (input.entryFilterPassed) {
    details.push("2차필터:통과");
  } else {
    details.push("2차필터:실패");
  }

  if (input.entryFilterReason) {
    details.push(`필터사유:${input.entryFilterReason}`);
  }

  return details.join(" | ");
}