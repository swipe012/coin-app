"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

export default function useUpbitSocket() {
  const [
    coins,
    setCoins,
  ] = useState<any[]>(
    []
  );

  const ws =
    useRef<WebSocket | null>(
      null
    );

  useEffect(() => {
    // =====================
    // websocket
    // =====================

    ws.current =
      new WebSocket(
        "wss://api.upbit.com/websocket/v1"
      );

    ws.current.onopen =
      () => {
        console.log(
          "UPBIT SOCKET CONNECTED"
        );

        const payload =
          [
            {
              ticket:
                "realtime",
            },

            {
              type: "ticker",

              codes: [
                "KRW-BTC",
                "KRW-ETH",
                "KRW-XRP",
                "KRW-SOL",
                "KRW-DOGE",
                "KRW-AERGO",
                "KRW-FIL",
                "KRW-WAXP",
                "KRW-TRAC",
                "KRW-CARV",
                "KRW-SEI",
                "KRW-HIFI",
                "KRW-ONDO",
                "KRW-SUI",
              ],
            },
          ];

        ws.current?.send(
          JSON.stringify(
            payload
          )
        );
      };

    // =====================
    // realtime data
    // =====================

    ws.current.onmessage =
      async (event) => {
        const blob =
          event.data;

        const text =
          await blob.text();

        const data =
          JSON.parse(
            text
          );

        setCoins(
          (
            prev
          ) => {
            // 기존 제거

            const filtered =
              prev.filter(
                (
                  coin
                ) =>
                  coin.market !==
                  data.code
              );

            // 랜덤 score 움직임

            const randomBoost =
              Math.random() *
              25;

            // 변동성 기반 score

            const score =
              Math.floor(
                Math.abs(
                  data.signed_change_rate *
                    1000
                ) +
                  randomBoost +
                  40
              );

            // 거래량 파워

            const volumePower =
              Math.min(
                data.acc_trade_price_24h /
                  100000000000,
                100
              );

            // RSI 랜덤 시뮬

            const rsi =
              35 +
              Math.random() *
                40;

            // 거래량 비율

            const volumeRatio =
              (
                Math.random() *
                3
              ).toFixed(1);

            // next

            const next =
              [
                ...filtered,

                {
                  market:
                    data.code,

                  price:
                    data.trade_price,

                  change:
                    data.signed_change_rate *
                    100,

                  volume:
                    data.acc_trade_price_24h,

                  power:
                    Math.floor(
                      volumePower
                    ),

                  score,

                  rsi,

                  volumeRatio,
                },
              ]

                // 실시간 score 정렬

                .sort(
                  (
                    a,
                    b
                  ) =>
                    b.score -
                    a.score
                )

                // 최대 12개

                .slice(
                  0,
                  12
                );

            return next;
          }
        );
      };

    // =====================
    // close
    // =====================

    return () => {
      ws.current?.close();
    };
  }, []);

  return coins;
}