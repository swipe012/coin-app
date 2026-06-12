"use client";

import {
  useEffect,
  useState,
} from "react";

type Journal = {
  market: string;

  side:
    | "LONG"
    | "SHORT";

  entry: number;

  exit: number;

  pnl: number;

  duration: string;

  aiScore: number;

  result:
    | "WIN"
    | "LOSS";
};

export default function AITradeJournal() {
  const [rows, setRows] =
    useState<
      Journal[]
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

    const durations = [
      "14m",
      "22m",
      "45m",
      "1h 12m",
      "2h 4m",
      "3h 30m",
    ];

    const generate =
      () => {
        const next: Journal[] =
          Array.from({
            length: 10,
          }).map(() => {
            const side:
              | "LONG"
              | "SHORT" =
              Math.random() >
              0.5
                ? "LONG"
                : "SHORT";

            const pnl =
              Number(
                (
                  Math.random() *
                    18 -
                  5
                ).toFixed(2)
              );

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

              exit:
                Math.floor(
                  1000 +
                    Math.random() *
                      100000
                ),

              pnl,

              aiScore:
                Math.floor(
                  50 +
                    Math.random() *
                      50
                ),

              duration:
                durations[
                  Math.floor(
                    Math.random() *
                      durations.length
                  )
                ],

              result:
                pnl >= 0
                  ? "WIN"
                  : "LOSS",
            };
          });

        setRows(next);
      };

    generate();

    const interval =
      setInterval(
        generate,
        2500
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
          bottom-[-100px]
          left-[-100px]
          w-[280px]
          h-[280px]
          rounded-full
          bg-purple-500/10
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
            AI TRADE JOURNAL
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            EXECUTION HISTORY
            ANALYSIS
          </div>
        </div>

        <div
          className="
            px-5
            py-3
            rounded-2xl
            bg-purple-500
            text-black
            font-black
          "
        >
          LIVE RECORDS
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
                EXIT
              </th>

              <th className="text-left py-4">
                DURATION
              </th>

              <th className="text-left py-4">
                AI SCORE
              </th>

              <th className="text-left py-4">
                PNL
              </th>

              <th className="text-left py-4">
                RESULT
              </th>
            </tr>
          </thead>

          <tbody>
            {rows.map(
              (
                row,
                index
              ) => {
                const pnlColor =
                  row.pnl >= 0
                    ? "text-green-400"
                    : "text-red-400";

                const sideColor =
                  row.side ===
                  "LONG"
                    ? "text-green-400"
                    : "text-red-400";

                const resultColor =
                  row.result ===
                  "WIN"
                    ? "bg-green-500 text-black"
                    : "bg-red-500 text-white";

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
                      $
                      {
                        row.exit.toLocaleString()
                      }
                    </td>

                    <td className="py-5 font-bold">
                      {
                        row.duration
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
                              bg-purple-400
                            "
                            style={{
                              width: `${row.aiScore}%`,
                            }}
                          />
                        </div>

                        <span
                          className="
                            font-black
                          "
                        >
                          {
                            row.aiScore
                          }
                        </span>
                      </div>
                    </td>

                    <td
                      className={`py-5 font-black ${pnlColor}`}
                    >
                      {row.pnl >= 0
                        ? "+"
                        : ""}
                      {
                        row.pnl
                      }
                      %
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
                          ${resultColor}
                        `}
                      >
                        {
                          row.result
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