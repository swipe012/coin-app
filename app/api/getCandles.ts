export async function getMinuteCandles(

  market: string
) {

  try {

    const res =
      await fetch(

        `https://api.upbit.com/v1/candles/minutes/1?market=${market}&count=60`,

        {

          cache:
            "no-store",
        }
      );

    const data =
      await res.json();

    // 오래된 순서로 정렬
    const reversed =
      data.reverse();

    const closes =
      reversed.map(
        (
          candle: any
        ) =>

          candle.trade_price
      );

    const volumes =
      reversed.map(
        (
          candle: any
        ) =>

          candle.candle_acc_trade_volume
      );

    return {

      closes,

      volumes,
    };
  }

  catch (
    err
  ) {

    console.log(
      "캔들 조회 실패",
      err
    );

    return {

      closes: [],

      volumes: [],
    };
  }
}