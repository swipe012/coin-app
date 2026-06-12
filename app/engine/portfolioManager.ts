import {

  getBalances,

} from "./upbitTrade";

export type PortfolioPosition = {

  market: string;

  balance: number;

  avgBuyPrice: number;

};

export async function getPortfolio() {

  try {

    const balances =
      await getBalances();

    const positions =
      balances

        .filter(

          (
            item: any
          ) =>

            item.currency !==
              "KRW" &&

            Number(
              item.balance
            ) > 0
        )

        .map(
          (
            item: any
          ) => {

            return {

              market: `KRW-${item.currency}`,

              balance:
                Number(
                  item.balance
                ),

              avgBuyPrice:
                Number(

                  item.avg_buy_price
                ),
            };
          }
        );

    return positions;
  }

  catch (
    err
  ) {

    console.log(
      "포트폴리오 조회 실패",
      err
    );

    return [];
  }
}

// =====================
// 수익률 계산
// =====================

export function calculateProfitRate(

  currentPrice: number,

  avgBuyPrice: number
) {

  return (

    (
      currentPrice -
      avgBuyPrice
    ) /

    avgBuyPrice
  ) * 100;
}