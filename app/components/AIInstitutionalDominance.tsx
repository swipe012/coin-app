"use client";

import {
  useEffect,
  useState,
} from "react";

type Dominance = {
  asset: string;

  institution: number;

  retail: number;

  whale: number;

  smartMoney: number;

  dominance: "BULLISH" | "BEARISH";

  flow: number;
};

export default function AIInstitutionalDominance() {
  const [data, setData] =
    useState<
      Dominance[]
    >([]);

  useEffect(() => {
    const assets = [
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
        const next: Dominance[] =
          assets.map(
            (asset) => {
              const institution =
                Math.floor(
                  40 +
                    Math.random() *
                      55
                );

              const whale =
                Math.floor(
                  20 +
                    Math.random() *
                      60
                );

              const smartMoney =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const retail =
                Math.floor(
                  10 +
                    Math.random() *
                      60
                );

              const flow =
                Number(
                  (
                    Math.random() *
                      18 -
                    6
                  ).toFixed(2)
                );

              return {
                asset,

                institution,

                whale,

                smartMoney,

                retail,

                flow,

                dominance:
                  flow >= 0
                    ? "BULLISH"
                    : "BEARISH",
              };
            }
          );

        next.sort(
          (a, b) =>
            b.smartMoney -
            a.smartMoney
        );

        setData(next);
      };

    generate();

    const interval =
      setInterval(
        generate,
        1600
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
          top-[-150px]
          left-[-150px]
          w-[380px]
          h-[380px]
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
            INSTITUTIONAL DOMINANCE
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            SMART MONEY
            TRACKING ENGINE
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
          LIVE FLOW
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
                ASSET
              </th>

              <th className="text-left py-4">
                INSTITUTION
              </th>

              <th className="text-left py-4">
                WHALE
              </th>

              <th className="text-left py-4">
                SMART MONEY
              </th>

              <th className="text-left py-4">
                RETAIL
              </th>

              <th className="text-left py-4">
                FLOW
              </th>

              <th className="text-left py-4">
                DOMINANCE
              </th>
            </tr>
          </thead>

          <tbody>
            {data.map(
              (
                row,
                index
              ) => {
                const positive =
                  row.flow >= 0;

                return (
                  <tr
                    key={index}
                    className="
                      border-b
                      border-zinc-900
                    "
                  >
                    <td className="py-5 text-2xl font-black">
                      {
                        row.asset
                      }
                    </td>

                    <td className="py-5">
                      <Progress
                        value={
                          row.institution
                        }
                        color="bg-cyan-400"
                      />
                    </td>

                    <td className="py-5">
                      <Progress
                        value={
                          row.whale
                        }
                        color="bg-red-400"
                      />
                    </td>

                    <td className="py-5">
                      <Progress
                        value={
                          row.smartMoney
                        }
                        color="bg-green-400"
                      />
                    </td>

                    <td className="py-5">
                      <Progress
                        value={
                          row.retail
                        }
                        color="bg-yellow-400"
                      />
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
                        : ""}
                      {row.flow}%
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
                            row.dominance ===
                            "BULLISH"
                              ? "bg-green-500 text-black"
                              : "bg-red-500 text-white"
                          }
                        `}
                      >
                        {
                          row.dominance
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

function Progress({
  value,
  color,
}: {
  value: number;

  color: string;
}) {
  return (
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
            ${color}
          `}
          style={{
            width: `${value}%`,
          }}
        />
      </div>

      <span
        className="
          font-black
        "
      >
        {value}%
      </span>
    </div>
  );
}