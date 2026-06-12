export type RankedCoin = {

  code: string;

  trade_price: number;

  signed_change_rate: number;

  acc_trade_price_24h: number;

  rankScore: number;
};

export function rankCoins(
  coins: any[]
): RankedCoin[] {

  const ranked = coins.map(
    (
      coin
    ) => {

      let score = 0;

      // =====================
      // 거래대금
      // =====================

      const tradeValue =

        coin.acc_trade_price_24h;

      if (
        tradeValue >
        5000000000
      ) {

        score += 40;
      }

      // =====================
      // 상승률
      // =====================

      const changeRate =

        coin.signed_change_rate *
        100;

      if (
        changeRate > 1
      ) {

        score += 20;
      }

      if (
        changeRate > 3
      ) {

        score += 30;
      }

      // =====================
      // 너무 급등 제외
      // =====================

      if (
        changeRate > 15
      ) {

        score -= 50;
      }

      return {

        ...coin,

        rankScore:
          score,
      };
    }
  );

  // =====================
  // 점수순 정렬
  // =====================

  ranked.sort(

    (
      a,
      b
    ) =>

      b.rankScore -

      a.rankScore
  );

  // 상위 10개만
  return ranked.slice(
    0,
    10
  );
}