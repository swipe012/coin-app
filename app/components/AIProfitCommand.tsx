"use client";

import {
  useEffect,
  useState,
} from "react";

type ProfitData = {
  market: string;

  profit: number;

  winRate: number;

  aiScore: number;

  risk: number;

  leverage: number;

  mode:
    | "SAFE"
    | "ATTACK"
    | "BERSERK";
};

export default function AIProfitCommand() {
  const [rows, setRows] =
    useState<
      ProfitData[]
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
        const next: ProfitData[] =
          markets.map(
            (market) => {
              const profit =
                Number(
                  (
                    Math.random() *
                    25
                  ).toFixed(2)
                );

              const winRate =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const aiScore =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              const risk =
                Math.floor(
                  10 +
                    Math.random() *
                      90
                );

              const leverage =
                Math.floor(
                  1 +
                    Math.random() *
                      20
                );

              let mode:
                | "SAFE"
                | "ATTACK"
                | "BERSERK" =
                "SAFE";

              if (
                leverage >=
                15
              ) {
                mode =
                  "BERSERK";
              } else if (
                leverage >=
                8
              ) {
                mode =
                  "ATTACK";
              }

              return {
                market,

                profit,

                winRate,

                aiScore,

                risk,

                leverage,

                mode,
              };
            }
          );

        setRows(next);
      };

    generate();

    const interval =
      setInterval(
        generate,
        900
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
        rounded-[42px]
        border
        border-zinc-800
        bg-zinc-950/80
        backdrop-blur-3xl
        p-6
      "
    >
      <div
        className="
          absolute
          top-[-250px]
          left-[-250px]
          w-[700px]
          h-[700px]
          rounded-full
          bg-yellow-500/10
          blur-3xl
        "
      />

      <div className="relative z-10">
        <div
          className="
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
              PROFIT COMMAND
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              AI PROFIT CONTROL CENTER
            </div>
          </div>

          <div
            className="
              px-6
              py-3
              rounded-2xl
              bg-yellow-500
              text-black
              font-black
            "
          >
            PROFIT ACTIVE
          </div>
        </div>

        <div className="space-y-4">
          {rows.map(
            (
              row,
              index
            ) => (
              <div
                key={index}
                className="
                  rounded-3xl
                  border
                  border-zinc-800
                  bg-black/30
                  p-5
                "
              >
                <div
                  className="
                    flex
                    flex-col
                    xl:flex-row
                    xl:items-center
                    justify-between
                    gap-5
                  "
                >
                  <div>
                    <div
                      className="
                        text-3xl
                        font-black
                      "
                    >
                      {
                        row.market
                      }
                    </div>

                    <div
                      className="
                        text-zinc-500
                        mt-2
                      "
                    >
                      AI SCORE:
                      {" "}
                      {
                        row.aiScore
                      }
                    </div>
                  </div>

                  <div
                    className="
                      flex
                      items-center
                      gap-6
                      flex-wrap
                    "
                  >
                    <Metric
                      title="PROFIT"
                      value={`+${row.profit}%`}
                      color="text-emerald-400"
                    />

                    <Metric
                      title="WIN"
                      value={`${row.winRate}%`}
                      color="text-cyan-400"
                    />

                    <Metric
                      title="RISK"
                      value={`${row.risk}%`}
                      color="text-red-400"
                    />

                    <Metric
                      title="LEV"
                      value={`${row.leverage}x`}
                      color="text-yellow-400"
                    />

                    <div
                      className={`
                        px-5
                        py-3
                        rounded-2xl
                        font-black
                        ${
                          row.mode ===
                          "BERSERK"
                            ? "bg-red-500 text-white"
                            : row.mode ===
                                "ATTACK"
                              ? "bg-orange-500 text-white"
                              : "bg-emerald-500 text-black"
                        }
                      `}
                    >
                      {
                        row.mode
                      }
                    </div>
                  </div>
                </div>

                <div className="mt-5">
                  <div
                    className="
                      h-3
                      rounded-full
                      overflow-hidden
                      bg-zinc-800
                    "
                  >
                    <div
                      className="
                        h-full
                        bg-yellow-400
                      "
                      style={{
                        width: `${row.aiScore}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}

function Metric({
  title,
  value,
  color,
}: {
  title: string;
  value: string;
  color: string;
}) {
  return (
    <div>
      <div
        className="
          text-sm
          text-zinc-500
          font-bold
        "
      >
        {title}
      </div>

      <div
        className={`
          text-2xl
          font-black
          ${color}
        `}
      >
        {value}
      </div>
    </div>
  );
}