"use client";

import {
  useEffect,
  useState,
} from "react";

type Matrix = {
  strategy: string;

  winRate: number;

  pnl: number;

  sharpe: number;

  drawdown: number;

  aiGrade:
    | "S"
    | "A"
    | "B"
    | "C";

  status:
    | "ACTIVE"
    | "TESTING"
    | "DISABLED";
};

export default function AIProfitMatrix() {
  const [rows, setRows] =
    useState<
      Matrix[]
    >([]);

  useEffect(() => {
    const strategies = [
      "HFT SCALP",
      "WHALE TRACK",
      "LIQ SWEEP",
      "AI TREND",
      "MOMENTUM",
      "REVERSAL",
      "GRID FLOW",
      "DARKPOOL",
    ];

    const generate =
      () => {
        const next: Matrix[] =
          strategies.map(
            (
              strategy
            ) => {
              const winRate =
                Number(
                  (
                    45 +
                    Math.random() *
                      50
                  ).toFixed(
                    1
                  )
                );

              const pnl =
                Number(
                  (
                    Math.random() *
                      240 -
                    20
                  ).toFixed(
                    1
                  )
                );

              const sharpe =
                Number(
                  (
                    Math.random() *
                    5
                  ).toFixed(2)
                );

              const drawdown =
                Number(
                  (
                    Math.random() *
                    30
                  ).toFixed(1)
                );

              let aiGrade:
                | "S"
                | "A"
                | "B"
                | "C" =
                "C";

              if (
                pnl >= 150
              ) {
                aiGrade =
                  "S";
              } else if (
                pnl >= 90
              ) {
                aiGrade =
                  "A";
              } else if (
                pnl >= 40
              ) {
                aiGrade =
                  "B";
              }

              return {
                strategy,

                winRate,

                pnl,

                sharpe,

                drawdown,

                aiGrade,

                status:
                  pnl >= 60
                    ? "ACTIVE"
                    : pnl >=
                        20
                      ? "TESTING"
                      : "DISABLED",
              };
            }
          );

        next.sort(
          (a, b) =>
            b.pnl - a.pnl
        );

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
          right-[-150px]
          bottom-[-150px]
          w-[420px]
          h-[420px]
          rounded-full
          bg-green-500/10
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
            PROFIT MATRIX
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            AI STRATEGY
            PERFORMANCE TABLE
          </div>
        </div>

        <div
          className="
            px-5
            py-3
            rounded-2xl
            bg-green-500
            text-black
            font-black
          "
        >
          AI OPTIMIZED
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
                STRATEGY
              </th>

              <th className="text-left py-4">
                WIN RATE
              </th>

              <th className="text-left py-4">
                TOTAL PNL
              </th>

              <th className="text-left py-4">
                SHARPE
              </th>

              <th className="text-left py-4">
                DRAWDOWN
              </th>

              <th className="text-left py-4">
                AI GRADE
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
              ) => (
                <tr
                  key={index}
                  className="
                    border-b
                    border-zinc-900
                  "
                >
                  <td className="py-5 text-2xl font-black">
                    {
                      row.strategy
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
                            bg-cyan-400
                          "
                          style={{
                            width: `${row.winRate}%`,
                          }}
                        />
                      </div>

                      <span className="font-black">
                        {
                          row.winRate
                        }
                        %
                      </span>
                    </div>
                  </td>

                  <td
                    className={`
                      py-5
                      text-xl
                      font-black
                      ${
                        row.pnl >= 0
                          ? "text-green-400"
                          : "text-red-400"
                      }
                    `}
                  >
                    {row.pnl >= 0
                      ? "+"
                      : ""}
                    {row.pnl}%
                  </td>

                  <td className="py-5 font-black text-cyan-400">
                    {
                      row.sharpe
                    }
                  </td>

                  <td className="py-5 font-black text-orange-400">
                    {
                      row.drawdown
                    }
                    %
                  </td>

                  <td className="py-5">
                    <div
                      className={`
                        inline-flex
                        w-10
                        h-10
                        items-center
                        justify-center
                        rounded-full
                        font-black
                        ${
                          row.aiGrade ===
                          "S"
                            ? "bg-yellow-400 text-black"
                            : row.aiGrade ===
                                "A"
                              ? "bg-green-500 text-black"
                              : row.aiGrade ===
                                  "B"
                                ? "bg-cyan-500 text-black"
                                : "bg-zinc-700 text-white"
                        }
                      `}
                    >
                      {
                        row.aiGrade
                      }
                    </div>
                  </td>

                  <td className="py-5">
                    <div
                      className={`
                        inline-flex
                        px-4
                        py-2
                        rounded-xl
                        text-xs
                        font-black
                        ${
                          row.status ===
                          "ACTIVE"
                            ? "bg-green-500 text-black"
                            : row.status ===
                                "TESTING"
                              ? "bg-yellow-400 text-black"
                              : "bg-red-500 text-white"
                        }
                      `}
                    >
                      {
                        row.status
                      }
                    </div>
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}