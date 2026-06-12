const tradePowerMap: Record<
  string,
  {
    buy: number;
    sell: number;
  }
> = {};

export function connectUpbitSocket(
  onTicker: (
    market: string,
    price: number,
    change: number,
    power: number
  ) => void
) {
  const socket =
    new WebSocket(
      "wss://api.upbit.com/websocket/v1"
    );

  socket.onopen =
    () => {
      console.log(
        "✅ Upbit WebSocket 연결"
      );

      socket.send(
        JSON.stringify([
          {
            ticket:
              "trading-bot",
          },

          {
            type: "ticker",

            codes: [
              "KRW-BTC",
              "KRW-XRP",
              "KRW-ETH",
              "KRW-DOGE",
              "KRW-SOL",
              "KRW-SEI",
            ],
          },

          {
            type: "trade",

            codes: [
              "KRW-BTC",
              "KRW-XRP",
              "KRW-ETH",
              "KRW-DOGE",
              "KRW-SOL",
              "KRW-SEI",
            ],
          },
        ])
      );
    };

  socket.onmessage =
    async (
      event
    ) => {
      const blob =
        event.data;

      const text =
        await blob.text();

      const data =
        JSON.parse(
          text
        );

      const market =
        data.code;

      if (
        data.type ===
        "trade"
      ) {
        if (
          !tradePowerMap[
            market
          ]
        ) {
          tradePowerMap[
            market
          ] = {
            buy: 0,
            sell: 0,
          };
        }

        const volume =
          data.trade_volume ||
          0;

        if (
          data.ask_bid ===
          "BID"
        ) {
          tradePowerMap[
            market
          ].buy += volume;
        } else {
          tradePowerMap[
            market
          ].sell += volume;
        }
      }

      if (
        data.type ===
        "ticker"
      ) {
        const info =
          tradePowerMap[
            market
          ] || {
            buy: 1,
            sell: 1,
          };

        const power =
          Number(
            (
              (info.buy /
                Math.max(
                  info.sell,
                  1
                )) *
              100
            ).toFixed(1)
          );

        onTicker(
          market,
          data.trade_price,
          data.signed_change_rate,
          power
        );
      }
    };

  socket.onerror =
    (err) => {
      console.log(
        "❌ WebSocket 오류",
        err
      );
    };

  socket.onclose =
    () => {
      console.log(
        "🔌 WebSocket 종료"
      );
    };

  return socket;
}