type Candle = {

  close: number;

  volume: number;
};

const candleMap:
  Record<
    string,

    Candle[]
  > = {};

export function updateCandle(

  code: string,

  price: number,

  volume: number
) {

  if (
    !candleMap[
      code
    ]
  ) {

    candleMap[
      code
    ] = [];
  }

  candleMap[
    code
  ].push({

    close:
      price,

    volume,
  });

  // 최대 200개 유지
  if (

    candleMap[
      code
    ].length > 200
  ) {

    candleMap[
      code
    ].shift();
  }
}

export function getCandles(

  code: string
) {

  const candles =
    candleMap[
      code
    ] || [];

  return {

    closes:
      candles.map(
        (
          c
        ) => c.close
      ),

    volumes:
      candles.map(
        (
          c
        ) => c.volume
      ),
  };
}