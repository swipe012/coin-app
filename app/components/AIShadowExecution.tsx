"use client";

import {
  useEffect,
  useState,
} from "react";

type ShadowTrade = {
  market: string;

  side:
    | "LONG"
    | "SHORT";

  entry: number;

  current: number;

  pnl: number;

  confidence: number;

  stealth: number;

  execution:
    | "SPLIT"
    | "ICEBERG"
    | "HIDDEN";

  status:
    | "TRACKING"
    | "EXECUTING"
    | "EXIT READY";
};

export default function AIShadowExecution() {
  const [trades, setTrades] =
    useState<
      ShadowTrade[]
    >([]);

  useEffect(() => {
    const markets = [
      "BTC",
      "ETH",
      "SOL",
      "XRP",
      "DOGE",
      "SEI",
      "ONDO",
      "PEPE",
    ];

    const executions = [
      "SPLIT",
      "ICEBERG",
      "HIDDEN",
    ] as const;

    const generate =
      () => {
        const next: ShadowTrade[] =
          markets.map(
            (market) => {
              const entry =
                Math.floor(
                  1000 +
                    Math.random() *
                      100000
                );

              const current =
                entry +
                Math.floor(
                  Math.random() *
                    6000 -
                    3000
                );

              const pnl =
                Number(
                  (
                    ((current -
                      entry) /
                      entry) *
                    100
                  ).toFixed(
                    2
                  )
                );

              return {
                market,

                side:
                  Math.random() >
                  0.5
                    ? "LONG"
                    : "SHORT",

                entry,

                current,

                pnl,

                confidence:
                  Number(
                    (
                      70 +
                      Math.random() *
                        29
                    ).toFixed(
                      1
                    )
                  ),

                stealth:
                  Number(
                    (
                      60 +
                      Math.random() *
                        40
                    ).toFixed(
                      1
                    )
                  ),

                execution:
                  executions[
                    Math.floor(
                      Math.random() *
                        executions.length
                    )
                  ],

                status:
                  Math.random() >
                  0.66
                    ? "EXECUTING"
                    : Math.random() >
                        0.5
                      ? "TRACKING"
                      : "EXIT READY",
              };
            }
          );

        next.sort(
          (a, b) =>
            b.confidence -
            a.confidence
        );

        setTrades(next);
      };

    generate();

    const interval =
      setInterval(
        generate,
        1500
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
          left-[-150px]
          bottom-[-150px]
          w-[380px]
          h-[380px]
          rounded-full
          bg-red-500/10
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
            SHADOW EXECUTION
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            STEALTH ORDER
            ROUTING SYSTEM
          </div>
        </div>

        <div
          className="
            px-5
            py-3
            rounded-2xl
            bg-red-500
            text-white
            font-black
          "
        >
          HIDDEN FLOW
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
                SIDE
              </th>

              <th className="text-left py-4">
                ENTRY
              </th>

              <th className="text-left py-4">
                CURRENT
              </th>

              <th className="text-left py-4">
                PNL
              </th>

              <th className="text-left py-4">
                STEALTH
              </th>

              <th className="text-left py-4">
                EXECUTION
              </th>

              <th className="text-left py-4">
                STATUS
              </th>
            </tr>
          </thead>

          <tbody>
            {trades.map(
              (
                trade,
                index
              ) => {
                const pnlPositive =
                  trade.pnl >= 0;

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
                        trade.market
                      }
                    </td>

                    <td
                      className={`py-5 font-black ${
                        trade.side ===
                        "LONG"
                          ? "text-green-400"
                          : "text-red-400"
                      }`}
                    >
                      {
                        trade.side
                      }
                    </td>

                    <td className="py-5 font-bold">
                      $
                      {trade.entry.toLocaleString()}
                    </td>

                    <td className="py-5 font-bold">
                      $
                      {trade.current.toLocaleString()}
                    </td>

                    <td
                      className={`py-5 text-xl font-black ${
                        pnlPositive
                          ? "text-green-400"
                          : "text-red-400"
                      }`}
                    >
                      {pnlPositive
                        ? "+"
                        : ""}
                      {trade.pnl}%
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
                            className="
                              h-full
                              bg-red-400
                            "
                            style={{
                              width: `${trade.stealth}%`,
                            }}
                          />
                        </div>

                        <span className="font-black">
                          {
                            trade.stealth
                          }
                          %
                        </span>
                      </div>
                    </td>

                    <td className="py-5">
                      <div
                        className="
                          px-3
                          py-1
                          rounded-xl
                          bg-zinc-800
                          inline-flex
                          text-xs
                          font-black
                        "
                      >
                        {
                          trade.execution
                        }
                      </div>
                    </td>

                    <td className="py-5">
                      <div
                        className={`
                          inline-flex
                          px-3
                          py-1
                          rounded-xl
                          text-xs
                          font-black
                          ${
                            trade.status ===
                            "EXECUTING"
                              ? "bg-green-500 text-black"
                              : trade.status ===
                                  "TRACKING"
                                ? "bg-cyan-500 text-black"
                                : "bg-yellow-500 text-black"
                          }
                        `}
                      >
                        {
                          trade.status
                        }
                      </div>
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