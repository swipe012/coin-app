"use client";

import {
  useEffect,
  useState,
} from "react";

type Dominion = {
  market: string;

  dominion: number;

  quantum: number;

  execution: number;

  ai: number;

  prediction: number;

  mode:
    | "NORMAL"
    | "DOMINION"
    | "SUPREME";
};

export default function AIQuantumDominion() {
  const [rows, setRows] =
    useState<
      Dominion[]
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
              const dominion =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              const quantum =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const execution =
                Math.floor(
                  40 +
                    Math.random() *
                      60
                );

              const ai =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const prediction =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              let mode:
                | "NORMAL"
                | "DOMINION"
                | "SUPREME" =
                "NORMAL";

              if (
                dominion >=
                97
              ) {
                mode =
                  "SUPREME";
              } else if (
                prediction >=
                85
              ) {
                mode =
                  "DOMINION";
              }

              return {
                market,

                dominion,

                quantum,

                execution,

                ai,

                prediction,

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
        60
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
          left-[-400px]
          top-[-400px]
          w-[1000px]
          h-[1000px]
          rounded-full
          bg-orange-500/10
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
              QUANTUM DOMINION
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              ABSOLUTE MARKET CONTROL AI
            </div>

          </div>

          <div
            className="
              px-6
              py-3
              rounded-2xl
              bg-orange-500
              text-black
              font-black
            "
          >
            DOMINION ACTIVE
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
                      DOMINION FIELD ACTIVE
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
                      title="DOM"
                      value={`${row.dominion}%`}
                      color="text-orange-400"
                    />

                    <Metric
                      title="QUANTUM"
                      value={`${row.quantum}%`}
                      color="text-cyan-400"
                    />

                    <Metric
                      title="EXEC"
                      value={`${row.execution}%`}
                      color="text-red-400"
                    />

                    <Metric
                      title="AI"
                      value={`${row.ai}%`}
                      color="text-violet-400"
                    />

                    <Metric
                      title="PREDICT"
                      value={`${row.prediction}%`}
                      color="text-emerald-400"
                    />

                    <div
                      className={`
                        px-5
                        py-3
                        rounded-2xl
                        font-black
                        ${
                          row.mode ===
                          "SUPREME"
                            ? "bg-red-500 text-white"
                            : row.mode ===
                                "DOMINION"
                              ? "bg-orange-500 text-black"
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
                        bg-orange-400
                      "
                      style={{
                        width: `${row.dominion}%`,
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