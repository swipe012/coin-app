"use client";

import {
  useEffect,
  useState,
} from "react";

type Matrix = {
  market: string;

  infinity: number;

  singularity: number;

  neural: number;

  quantum: number;

  domination: number;

  mode:
    | "ACTIVE"
    | "OVERDRIVE"
    | "INFINITE";
};

export default function AIInfinityMatrix() {
  const [rows, setRows] =
    useState<
      Matrix[]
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
        const next =
          markets.map(
            (
              market
            ) => {
              const infinity =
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

              const neural =
                Math.floor(
                  40 +
                    Math.random() *
                      60
                );

              const quantum =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const domination =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              let mode:
                | "ACTIVE"
                | "OVERDRIVE"
                | "INFINITE" =
                "ACTIVE";

              if (
                infinity >=
                97
              ) {
                mode =
                  "INFINITE";
              } else if (
                domination >=
                85
              ) {
                mode =
                  "OVERDRIVE";
              }

              return {
                market,

                infinity,

                singularity,

                neural,

                quantum,

                domination,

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
        300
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
          right-[-300px]
          bottom-[-300px]
          w-[800px]
          h-[800px]
          rounded-full
          bg-indigo-500/10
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
              INFINITY MATRIX
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              INFINITE AI DOMINATION ENGINE
            </div>
          </div>

          <div
            className="
              px-6
              py-3
              rounded-2xl
              bg-indigo-500
              text-white
              font-black
            "
          >
            MATRIX SYNC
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
                      AI DIMENSION LINKED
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
                      title="INF"
                      value={`${row.infinity}%`}
                      color="text-indigo-400"
                    />

                    <Metric
                      title="SINGULAR"
                      value={`${row.singularity}%`}
                      color="text-cyan-400"
                    />

                    <Metric
                      title="NEURAL"
                      value={`${row.neural}%`}
                      color="text-emerald-400"
                    />

                    <Metric
                      title="QUANT"
                      value={`${row.quantum}%`}
                      color="text-yellow-400"
                    />

                    <Metric
                      title="DOM"
                      value={`${row.domination}%`}
                      color="text-red-400"
                    />

                    <div
                      className={`
                        px-5
                        py-3
                        rounded-2xl
                        font-black
                        ${
                          row.mode ===
                          "INFINITE"
                            ? "bg-red-500 text-white"
                            : row.mode ===
                                "OVERDRIVE"
                              ? "bg-indigo-500 text-white"
                              : "bg-zinc-700 text-white"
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
                        bg-indigo-400
                      "
                      style={{
                        width: `${row.infinity}%`,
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