"use client";

import {
  useEffect,
  useState,
} from "react";

type Backtest = {
  strategy: string;

  trades: number;

  winRate: number;

  pnl: number;

  sharpe: number;

  drawdown: number;

  status:
    | "RUNNING"
    | "OPTIMIZED"
    | "TESTING";
};

export default function AIBacktestCenter() {
  const [rows, setRows] =
    useState<
      Backtest[]
    >([]);

  useEffect(() => {
    const strategies = [
      "AI SCALPING V7",
      "WHALE HUNTER",
      "ORDERFLOW PRO",
      "INSTITUTION GRID",
      "QUANTUM TREND",
      "LIQUIDATION SNIPER",
      "AI REVERSAL X",
      "HFT ENGINE",
    ];

    const generate =
      () => {
        const next: Backtest[] =
          strategies.map(
            (
              strategy
            ) => {
              const pnl =
                Number(
                  (
                    20 +
                    Math.random() *
                      180
                  ).toFixed(2)
                );

              const winRate =
                Number(
                  (
                    55 +
                    Math.random() *
                      40
                  ).toFixed(1)
                );

              const sharpe =
                Number(
                  (
                    1 +
                    Math.random() *
                      4
                  ).toFixed(2)
                );

              const drawdown =
                Number(
                  (
                    Math.random() *
                    12
                  ).toFixed(2)
                );

              const statuses: (
                | "RUNNING"
                | "OPTIMIZED"
                | "TESTING"
              )[] = [
                "RUNNING",
                "OPTIMIZED",
                "TESTING",
              ];

              return {
                strategy,

                trades:
                  Math.floor(
                    100 +
                      Math.random() *
                        1200
                  ),

                winRate,

                pnl,

                sharpe,

                drawdown,

                status:
                  statuses[
                    Math.floor(
                      Math.random() *
                        statuses.length
                    )
                  ],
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
          top-[-100px]
          left-[-100px]
          w-[280px]
          h-[280px]
          rounded-full
          bg-blue-500/10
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
            AI BACKTEST CENTER
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            STRATEGY
            VALIDATION
            ENGINE
          </div>
        </div>

        <div
          className="
            px-5
            py-3
            rounded-2xl
            bg-blue-500
            text-black
            font-black
          "
        >
          LIVE TEST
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
                TRADES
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
                const pnlColor =
                  row.pnl >=
                  100
                    ? "text-green-400"
                    : row.pnl >=
                        60
                      ? "text-cyan-400"
                      : "text-yellow-400";

                const statusColor =
                  row.status ===
                  "RUNNING"
                    ? "bg-green-500 text-black"
                    : row.status ===
                        "OPTIMIZED"
                      ? "bg-cyan-500 text-black"
                      : "bg-yellow-500 text-black";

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
                          text-xl
                          font-black
                        "
                      >
                        {
                          row.strategy
                        }
                      </div>
                    </td>

                    <td className="py-5 font-bold">
                      {
                        row.trades.toLocaleString()
                      }
                    </td>

                    <td className="py-5 font-black text-green-400">
                      {
                        row.winRate
                      }
                      %
                    </td>

                    <td
                      className={`py-5 text-xl font-black ${pnlColor}`}
                    >
                      +
                      {
                        row.pnl
                      }
                      %
                    </td>

                    <td className="py-5 font-bold">
                      {
                        row.sharpe
                      }
                    </td>

                    <td className="py-5 font-bold text-red-400">
                      {
                        row.drawdown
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