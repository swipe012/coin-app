"use client";

import {
  useEffect,
  useState,
} from "react";

type Flow = {
  market: string;

  inflow: number;

  outflow: number;

  net: number;

  activity:
    | "ACCUMULATION"
    | "DISTRIBUTION";

  strength: number;
};

export default function AIInstitutionalDashboard() {
  const [rows, setRows] =
    useState<
      Flow[]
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

    const generate =
      () => {
        const next: Flow[] =
          markets.map(
            (market) => {
              const inflow =
                Math.floor(
                  1000000 +
                    Math.random() *
                      90000000
                );

              const outflow =
                Math.floor(
                  1000000 +
                    Math.random() *
                      90000000
                );

              const net =
                inflow -
                outflow;

              return {
                market,

                inflow,

                outflow,

                net,

                strength:
                  Math.floor(
                    50 +
                      Math.random() *
                        50
                  ),

                activity:
                  net >= 0
                    ? "ACCUMULATION"
                    : "DISTRIBUTION",
              };
            }
          );

        next.sort(
          (a, b) =>
            Math.abs(
              b.net
            ) -
            Math.abs(
              a.net
            )
        );

        setRows(next);
      };

    generate();

    const interval =
      setInterval(
        generate,
        2000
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
          right-[-120px]
          top-[-120px]
          w-[300px]
          h-[300px]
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
            INSTITUTIONAL FLOW
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            SMART MONEY
            TRACKING SYSTEM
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
          AI DETECTED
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
                INFLOW
              </th>

              <th className="text-left py-4">
                OUTFLOW
              </th>

              <th className="text-left py-4">
                NET FLOW
              </th>

              <th className="text-left py-4">
                STRENGTH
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
                const positive =
                  row.net >= 0;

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
                      $
                      {(
                        row.inflow /
                        1000000
                      ).toFixed(
                        1
                      )}
                      M
                    </td>

                    <td className="py-5 font-bold text-red-400">
                      $
                      {(
                        row.outflow /
                        1000000
                      ).toFixed(
                        1
                      )}
                      M
                    </td>

                    <td
                      className={`py-5 text-xl font-black ${
                        positive
                          ? "text-green-400"
                          : "text-red-400"
                      }`}
                    >
                      {positive
                        ? "+"
                        : "-"}
                      $
                      {(
                        Math.abs(
                          row.net
                        ) /
                        1000000
                      ).toFixed(
                        1
                      )}
                      M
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
                                positive
                                  ? "bg-green-400"
                                  : "bg-red-400"
                              }
                            `}
                            style={{
                              width: `${row.strength}%`,
                            }}
                          />
                        </div>

                        <span className="font-black">
                          {
                            row.strength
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
                          ${
                            positive
                              ? "bg-green-500 text-black"
                              : "bg-red-500 text-white"
                          }
                        `}
                      >
                        {
                          row.activity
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