"use client";

import {
  useEffect,
  useState,
} from "react";

type Pressure = {
  market: string;

  bid: number;

  ask: number;

  dominance:
    | "BUYERS"
    | "SELLERS";

  imbalance: number;

  spread: number;
};

export default function AIOrderBookPressure() {
  const [rows, setRows] =
    useState<
      Pressure[]
    >([]);

  useEffect(() => {
    const markets = [
      "BTC",
      "ETH",
      "SOL",
      "XRP",
      "DOGE",
      "SEI",
      "PEPE",
      "ONDO",
    ];

    const generate =
      () => {
        const next: Pressure[] =
          markets.map(
            (market) => {
              const bid =
                Math.floor(
                  500 +
                    Math.random() *
                      5000
                );

              const ask =
                Math.floor(
                  500 +
                    Math.random() *
                      5000
                );

              const imbalance =
                Math.floor(
                  (bid /
                    (bid +
                      ask)) *
                    100
                );

              return {
                market,

                bid,

                ask,

                imbalance,

                spread:
                  Number(
                    (
                      Math.random() *
                      0.25
                    ).toFixed(3)
                  ),

                dominance:
                  bid > ask
                    ? "BUYERS"
                    : "SELLERS",
              };
            }
          );

        setRows(next);
      };

    generate();

    const interval =
      setInterval(
        generate,
        1200
      );

    return () =>
      clearInterval(
        interval
      );
  }, []);

  return (
    <div
      className="
        relative
        overflow-hidden
        rounded-[40px]
        border
        border-zinc-800
        bg-zinc-900/80
        backdrop-blur-2xl
        p-6
      "
    >
      <div
        className="
          absolute
          top-[-120px]
          left-[-120px]
          w-[280px]
          h-[280px]
          rounded-full
          bg-cyan-500/10
          blur-3xl
        "
      />

      <div
        className="
          relative
          z-10
          flex
          items-center
          justify-between
          mb-8
        "
      >
        <div>
          <div
            className="
              text-5xl
              font-black
            "
          >
            ORDERBOOK PRESSURE
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            REALTIME DEPTH
            IMBALANCE ENGINE
          </div>
        </div>

        <div
          className="
            px-5
            py-3
            rounded-2xl
            bg-cyan-500
            text-black
            font-black
          "
        >
          LIVE DEPTH
        </div>
      </div>

      <div
        className="
          relative
          z-10
          overflow-x-auto
        "
      >
        <table
          className="
            w-full
            border-collapse
          "
        >
          <thead>
            <tr
              className="
                border-b
                border-zinc-800
                text-zinc-500
              "
            >
              <th className="text-left py-4">
                MARKET
              </th>

              <th className="text-left py-4">
                BID
              </th>

              <th className="text-left py-4">
                ASK
              </th>

              <th className="text-left py-4">
                IMBALANCE
              </th>

              <th className="text-left py-4">
                SPREAD
              </th>

              <th className="text-left py-4">
                DOMINANCE
              </th>
            </tr>
          </thead>

          <tbody>
            {rows.map(
              (
                row,
                index
              ) => {
                const dominanceColor =
                  row.dominance ===
                  "BUYERS"
                    ? "text-green-400"
                    : "text-red-400";

                return (
                  <tr
                    key={index}
                    className="
                      border-b
                      border-zinc-900
                    "
                  >
                    <td className="py-5 text-xl font-black">
                      {
                        row.market
                      }
                    </td>

                    <td className="py-5 font-bold text-green-400">
                      {
                        row.bid.toLocaleString()
                      }
                    </td>

                    <td className="py-5 font-bold text-red-400">
                      {
                        row.ask.toLocaleString()
                      }
                    </td>

                    <td className="py-5">
                      <div
                        className="
                          flex
                          items-center
                          gap-3
                        "
                      >
                        <div
                          className="
                            w-[140px]
                            h-3
                            rounded-full
                            bg-zinc-800
                            overflow-hidden
                          "
                        >
                          <div
                            className={`
                              h-full
                              ${
                                row.imbalance >=
                                50
                                  ? "bg-green-400"
                                  : "bg-red-400"
                              }
                            `}
                            style={{
                              width: `${row.imbalance}%`,
                            }}
                          />
                        </div>

                        <span
                          className="
                            font-black
                          "
                        >
                          {
                            row.imbalance
                          }
                          %
                        </span>
                      </div>
                    </td>

                    <td className="py-5 font-bold">
                      {
                        row.spread
                      }
                      %
                    </td>

                    <td
                      className={`py-5 font-black ${dominanceColor}`}
                    >
                      {
                        row.dominance
                      }
                    </td>
                  </tr>
                );
              }
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}