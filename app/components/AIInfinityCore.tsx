"use client";

import {
  useEffect,
  useState,
} from "react";

type InfinityCore = {
  market: string;

  infinityScore: number;

  singularity: number;

  probability: number;

  marketGravity: number;

  aiMode:
    | "GOD MODE"
    | "HUNTER"
    | "SHADOW";

  execution:
    | "LONG"
    | "SHORT";
};

export default function AIInfinityCore() {
  const [rows, setRows] =
    useState<
      InfinityCore[]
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
        const next: InfinityCore[] =
          markets.map(
            (market) => {
              const infinityScore =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              const singularity =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const probability =
                Math.floor(
                  40 +
                    Math.random() *
                      60
                );

              const marketGravity =
                Math.floor(
                  30 +
                    Math.random() *
                      70
                );

              let aiMode:
                | "GOD MODE"
                | "HUNTER"
                | "SHADOW" =
                "HUNTER";

              if (
                infinityScore >=
                92
              ) {
                aiMode =
                  "GOD MODE";
              } else if (
                marketGravity >=
                75
              ) {
                aiMode =
                  "SHADOW";
              }

              return {
                market,

                infinityScore,

                singularity,

                probability,

                marketGravity,

                aiMode,

                execution:
                  probability >=
                  65
                    ? "LONG"
                    : "SHORT",
              };
            }
          );

        setRows(next);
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
          left-[-120px]
          bottom-[-120px]
          w-[420px]
          h-[420px]
          rounded-full
          bg-violet-500/10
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
              INFINITY CORE
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              AUTONOMOUS MARKET DOMINATION AI
            </div>
          </div>

          <div
            className="
              px-5
              py-3
              rounded-2xl
              bg-violet-500
              text-white
              font-black
            "
          >
            CORE ACTIVE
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
                      EXECUTION:
                      {" "}
                      {
                        row.execution
                      }
                    </div>
                  </div>

                  <div
                    className="
                      flex
                      items-center
                      gap-6
                    "
                  >
                    <Metric
                      title="INFINITY"
                      value={`${row.infinityScore}%`}
                      color="text-violet-400"
                    />

                    <Metric
                      title="SINGULARITY"
                      value={`${row.singularity}%`}
                      color="text-cyan-400"
                    />

                    <Metric
                      title="PROB"
                      value={`${row.probability}%`}
                      color="text-green-400"
                    />

                    <Metric
                      title="GRAVITY"
                      value={`${row.marketGravity}%`}
                      color="text-yellow-400"
                    />

                    <div
                      className={`
                        px-5
                        py-3
                        rounded-2xl
                        font-black
                        ${
                          row.aiMode ===
                          "GOD MODE"
                            ? "bg-red-500 text-white"
                            : row.aiMode ===
                                "SHADOW"
                              ? "bg-zinc-700 text-white"
                              : "bg-violet-500 text-white"
                        }
                      `}
                    >
                      {
                        row.aiMode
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
                        bg-violet-400
                      "
                      style={{
                        width: `${row.infinityScore}%`,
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