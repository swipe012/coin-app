export async function fetchUpbitMarkets() {

  try {

    const res =
      await fetch(
        "https://api.upbit.com/v1/ticker?markets=KRW-BTC,KRW-ETH,KRW-XRP,KRW-SOL,KRW-DOGE",
        {
          cache:
            "no-store",
        }
      );

    const data =
      await res.json();

    return data.map(
      (
        coin: any
      ) => ({

        market:
          coin.market,

        volume:
          coin.acc_trade_price_24h,

        changeRate:
          coin.signed_change_rate *
          100,

      })
    );

  } catch (err) {

    console.error(
      "업비트 마켓 조회 실패",
      err
    );

    return [];
  }
}