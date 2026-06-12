"use client";

import {
  useEffect,
  useState,
} from "react";

type Trade = {
  market: string;
  side: "LONG" | "SHORT";
  pnl: number;
  winRate: number;
  time: string;
};

export default function AITradeHistory() {
  const [trades, setTrades] =
    useState<Trade[]>(
      []
    );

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
        const next: Trade[] =
          Array.from({
            length: 12,
          }).map(() => {
            const pnl =
              Number(
                (
                  Math.random() *
                    16 -
                  3
                ).toFixed(2)
              );

            const side:
              | "LONG"
              | "SHORT" =
              Math.random() >
              0.5
                ? "LONG"
                : "SHORT";

            return {
              market:
                markets[
                  Math.floor(
                    Math.random() *
                      markets.length
                  )
                ],

              side,

              pnl,

              winRate:
                Math.floor(
                  60 +
                    Math.random() *
                      40
                ),

              time: `${Math.floor(
                Math.random() *
                  59
              )} sec ago`,
            };
          });

        setTrades(next);
      };

    generate();

    const interval =
      setInterval(
        generate,
        3000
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
      {/* glow */}

      <div
        className="
          absolute
          bottom-[-120px]
          right-[-120px]
          w-[300px]
          h-[300px]
          rounded-full
          bg-cyan-500/10
          blur-3xl
        "
      />

      {/* header */}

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
              text-4xl
              font-black
            "
          >
            AI TRADE HISTORY
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            REALTIME EXECUTION
            LOG ENGINE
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
          LIVE EXECUTION
        </div>
      </div>

      {/* table */}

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
            min-w-[900px]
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
                POSITION
              </th>

              <th className="text-left py-4">
                PNL
              </th>

              <th className="text-left py-4">
                WIN RATE
              </th>

              <th className="text-left py-4">
                EXECUTED
              </th>
            </tr>
          </thead>

          <tbody>
            {trades.map(
              (
                item,
                index
              ) => {
                const profit =
                  item.pnl >=
                  0;

                return (
                  <tr
                    key={index}
                    className="
                      border-b
                      border-zinc-900
                    "
                  >
                    <td className="py-5">
                      <div
                        className="
                          text-2xl
                          font-black
                        "
                      >
                        {
                          item.market
                        }
                      </div>
                    </td>

                    <td className="py-5">
                      <div
                        className={`
                          inline-flex
                          px-4
                          py-2
                          rounded-2xl
                          text-sm
                          font-black
                          ${
                            item.side ===
                            "LONG"
                              ? "bg-green-500 text-black"
                              : "bg-red-500 text-white"
                          }
                        `}
                      >
                        {
                          item.side
                        }
                      </div>
                    </td>

                    <td className="py-5">
                      <div
                        className={`
                          text-2xl
                          font-black
                          ${
                            profit
                              ? "text-green-400"
                              : "text-red-400"
                          }
                        `}
                      >
                        {profit
                          ? "+"
                          : ""}
                        {
                          item.pnl
                        }
                        %
                      </div>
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
                              bg-cyan-500
                            "
                            style={{
                              width: `${item.winRate}%`,
                            }}
                          />
                        </div>

                        <div
                          className="
                            font-black
                          "
                        >
                          {
                            item.winRate
                          }
                          %
                        </div>
                      </div>
                    </td>

                    <td className="py-5">
                      <div
                        className="
                          text-zinc-400
                          font-bold
                        "
                      >
                        {
                          item.time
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

      {/* footer */}

      <div
        className="
          relative
          z-10
          mt-6
          rounded-3xl
          border
          border-zinc-800
          bg-black/20
          p-5
          flex
          items-center
          justify-between
          flex-wrap
          gap-4
        "
      >
        <div>
          <div
            className="
              text-zinc-500
              text-sm
            "
          >
            EXECUTION STATUS
          </div>

          <div
            className="
              text-2xl
              font-black
              mt-2
            "
          >
            AUTO ORDER ENGINE ACTIVE
          </div>
        </div>

        <button
          className="
            px-8
            py-4
            rounded-2xl
            bg-cyan-500
            text-black
            font-black
            hover:scale-105
            transition-all
          "
        >
          OPEN FULL HISTORY
        </button>
      </div>
    </div>
  );
}