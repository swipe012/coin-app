"use client";

import {
  useEffect,
  useState,
} from "react";

type Execution = {
  market: string;

  side:
    | "LONG"
    | "SHORT";

  entry: number;

  leverage: number;

  pnl: number;

  probability: number;

  status:
    | "READY"
    | "EXECUTING"
    | "FILLED";
};

export default function AIExecutionMatrix() {
  const [rows, setRows] =
    useState<
      Execution[]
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
        const next: Execution[] =
          Array.from({
            length: 8,
          }).map(() => {
            const side:
              | "LONG"
              | "SHORT" =
              Math.random() >
              0.5
                ? "LONG"
                : "SHORT";

            const statuses: Execution["status"][] =
              [
                "READY",
                "EXECUTING",
                "FILLED",
              ];

            return {
              market:
                markets[
                  Math.floor(
                    Math.random() *
                      markets.length
                  )
                ],

              side,

              entry:
                Math.floor(
                  1000 +
                    Math.random() *
                      100000
                ),

              leverage:
                Math.floor(
                  2 +
                    Math.random() *
                      18
                ),

              pnl: Number(
                (
                  Math.random() *
                    14 -
                  4
                ).toFixed(2)
              ),

              probability:
                Math.floor(
                  55 +
                    Math.random() *
                      45
                ),

              status:
                statuses[
                  Math.floor(
                    Math.random() *
                      statuses.length
                  )
                ],
            };
          });

        setRows(next);
      };

    generate();

    const interval =
      setInterval(
        generate,
        1800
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
          top-[-100px]
          left-[-100px]
          w-[280px]
          h-[280px]
          rounded-full
          bg-emerald-500/10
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
            EXECUTION MATRIX
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            REALTIME AI
            EXECUTION ENGINE
          </div>
        </div>

        <div
          className="
            px-5
            py-3
            rounded-2xl
            bg-emerald-500
            text-black
            font-black
          "
        >
          LIVE EXECUTION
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
                text-zinc-500
                border-b
                border-zinc-800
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
                LEVERAGE
              </th>

              <th className="text-left py-4">
                AI %
              </th>

              <th className="text-left py-4">
                PNL
              </th>

              <th className="text-left py-4">
                STATUS
              </th>
            </tr>
          </thead>

          <tbody>
            {rows.map(
              (
                row,
                index
              ) => {
                const sideColor =
                  row.side ===
                  "LONG"
                    ? "text-green-400"
                    : "text-red-400";

                const pnlColor =
                  row.pnl >= 0
                    ? "text-green-400"
                    : "text-red-400";

                const statusColor =
                  row.status ===
                  "READY"
                    ? "bg-yellow-500 text-black"
                    : row.status ===
                        "EXECUTING"
                      ? "bg-blue-500 text-white"
                      : "bg-green-500 text-black";

                return (
                  <tr
                    key={index}
                    className="
                      border-b
                      border-zinc-900
                    "
                  >
                    <td className="py-5 font-black text-xl">
                      {
                        row.market
                      }
                    </td>

                    <td
                      className={`py-5 font-black ${sideColor}`}
                    >
                      {
                        row.side
                      }
                    </td>

                    <td className="py-5 font-bold">
                      $
                      {
                        row.entry.toLocaleString()
                      }
                    </td>

                    <td className="py-5 font-bold">
                      x
                      {
                        row.leverage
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
                            w-[120px]
                            h-3
                            rounded-full
                            bg-zinc-800
                            overflow-hidden
                          "
                        >
                          <div
                            className="
                              h-full
                              bg-emerald-500
                            "
                            style={{
                              width: `${row.probability}%`,
                            }}
                          />
                        </div>

                        <span
                          className="
                            font-black
                          "
                        >
                          {
                            row.probability
                          }
                          %
                        </span>
                      </div>
                    </td>

                    <td
                      className={`py-5 font-black ${pnlColor}`}
                    >
                      {row.pnl >= 0
                        ? "+"
                        : ""}
                      {row.pnl}%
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
                          ${statusColor}
                        `}
                      >
                        {
                          row.status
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