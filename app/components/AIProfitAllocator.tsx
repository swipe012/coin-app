"use client";

import {
  useEffect,
  useState,
} from "react";

type Allocation = {
  sector: string;

  capital: number;

  roi: number;

  risk: number;

  aiWeight: number;

  status:
    | "BOOSTING"
    | "HOLDING"
    | "REDUCING";
};

export default function AIProfitAllocator() {
  const [rows, setRows] =
    useState<
      Allocation[]
    >([]);

  useEffect(() => {
    const sectors = [
      "BTC CORE",
      "ETH TREND",
      "AI ALT",
      "MEME FLOW",
      "SCALPING",
      "HFT GRID",
      "SAFE HEDGE",
      "FUTURES CORE",
    ];

    const generate =
      () => {
        const next: Allocation[] =
          sectors.map(
            (
              sector
            ) => {
              const roi =
                Number(
                  (
                    Math.random() *
                      18 -
                    3
                  ).toFixed(2)
                );

              return {
                sector,

                capital:
                  Math.floor(
                    10000 +
                      Math.random() *
                        90000
                  ),

                roi,

                risk:
                  Number(
                    (
                      Math.random() *
                      100
                    ).toFixed(
                      1
                    )
                  ),

                aiWeight:
                  Number(
                    (
                      20 +
                      Math.random() *
                        80
                    ).toFixed(
                      1
                    )
                  ),

                status:
                  roi >= 8
                    ? "BOOSTING"
                    : roi >= 2
                      ? "HOLDING"
                      : "REDUCING",
              };
            }
          );

        next.sort(
          (a, b) =>
            b.roi - a.roi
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
          w-[380px]
          h-[380px]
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
            AI PROFIT ALLOCATOR
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            CAPITAL ROTATION
            ENGINE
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
          AUTO REBALANCE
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
                SECTOR
              </th>

              <th className="text-left py-4">
                CAPITAL
              </th>

              <th className="text-left py-4">
                ROI
              </th>

              <th className="text-left py-4">
                AI WEIGHT
              </th>

              <th className="text-left py-4">
                RISK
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
                const roiPositive =
                  row.roi >= 0;

                const statusColor =
                  row.status ===
                  "BOOSTING"
                    ? "bg-green-500 text-black"
                    : row.status ===
                        "HOLDING"
                      ? "bg-cyan-500 text-black"
                      : "bg-red-500 text-white";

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
                        row.sector
                      }
                    </td>

                    <td className="py-5 font-bold">
                      $
                      {row.capital.toLocaleString()}
                    </td>

                    <td
                      className={`py-5 text-xl font-black ${
                        roiPositive
                          ? "text-green-400"
                          : "text-red-400"
                      }`}
                    >
                      {roiPositive
                        ? "+"
                        : ""}
                      {row.roi}%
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
                            w-[150px]
                            h-3
                            rounded-full
                            bg-zinc-800
                            overflow-hidden
                          "
                        >
                          <div
                            className="
                              h-full
                              bg-green-400
                            "
                            style={{
                              width: `${row.aiWeight}%`,
                            }}
                          />
                        </div>

                        <span className="font-black">
                          {
                            row.aiWeight
                          }
                          %
                        </span>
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
                            className={`
                              h-full
                              ${
                                row.risk >=
                                70
                                  ? "bg-red-400"
                                  : row.risk >=
                                      40
                                    ? "bg-yellow-400"
                                    : "bg-green-400"
                              }
                            `}
                            style={{
                              width: `${row.risk}%`,
                            }}
                          />
                        </div>

                        <span className="font-black">
                          {
                            row.risk
                          }
                        </span>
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