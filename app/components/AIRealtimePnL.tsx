"use client";

import {
  useEffect,
  useState,
} from "react";

type Position = {
  market: string;

  side:
    | "LONG"
    | "SHORT";

  size: number;

  entry: number;

  current: number;

  pnl: number;

  roi: number;
};

export default function AIRealtimePnL() {
  const [positions, setPositions] =
    useState<
      Position[]
    >([]);

  const [totalPnL, setTotalPnL] =
    useState(0);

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
        const next: Position[] =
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
                  10000 -
                  5000
              );

            const pnl =
              Number(
                (
                  Math.random() *
                    400 -
                  120
                ).toFixed(2)
              );

            const roi =
              Number(
                (
                  Math.random() *
                    20 -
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

              size:
                Number(
                  (
                    Math.random() *
                      5 +
                    0.3
                  ).toFixed(2)
                ),

              entry,

              current,

              pnl,

              roi,
            };
          });

        const total =
          next.reduce(
            (
              acc,
              cur
            ) =>
              acc + cur.pnl,
            0
          );

        setTotalPnL(
          Number(
            total.toFixed(2)
          )
        );

        setPositions(next);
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
      {/* glow */}

      <div
        className="
          absolute
          bottom-[-100px]
          right-[-100px]
          w-[280px]
          h-[280px]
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
          flex-col
          xl:flex-row
          xl:items-center
          xl:justify-between
          gap-5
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
            REALTIME PNL
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            LIVE POSITION
            MONITORING SYSTEM
          </div>
        </div>

        <div
          className={`
            px-8
            py-5
            rounded-3xl
            font-black
            text-4xl
            ${
              totalPnL >= 0
                ? "bg-green-500 text-black"
                : "bg-red-500 text-white"
            }
          `}
        >
          {totalPnL >= 0
            ? "+"
            : ""}
          $
          {totalPnL}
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
                SIZE
              </th>

              <th className="text-left py-4">
                ENTRY
              </th>

              <th className="text-left py-4">
                CURRENT
              </th>

              <th className="text-left py-4">
                ROI
              </th>

              <th className="text-left py-4">
                PNL
              </th>
            </tr>
          </thead>

          <tbody>
            {positions.map(
              (
                pos,
                index
              ) => {
                const sideColor =
                  pos.side ===
                  "LONG"
                    ? "text-green-400"
                    : "text-red-400";

                const pnlColor =
                  pos.pnl >= 0
                    ? "text-green-400"
                    : "text-red-400";

                const roiColor =
                  pos.roi >= 0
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
                    <td className="py-5 font-black text-xl">
                      {
                        pos.market
                      }
                    </td>

                    <td
                      className={`py-5 font-black ${sideColor}`}
                    >
                      {
                        pos.side
                      }
                    </td>

                    <td className="py-5 font-bold">
                      {
                        pos.size
                      }
                    </td>

                    <td className="py-5 font-bold">
                      $
                      {
                        pos.entry.toLocaleString()
                      }
                    </td>

                    <td className="py-5 font-bold">
                      $
                      {
                        pos.current.toLocaleString()
                      }
                    </td>

                    <td
                      className={`py-5 font-black ${roiColor}`}
                    >
                      {pos.roi >= 0
                        ? "+"
                        : ""}
                      {
                        pos.roi
                      }
                      %
                    </td>

                    <td
                      className={`py-5 font-black text-xl ${pnlColor}`}
                    >
                      {pos.pnl >= 0
                        ? "+"
                        : ""}
                      $
                      {
                        pos.pnl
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