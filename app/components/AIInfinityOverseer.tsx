"use client";

import {
  useEffect,
  useState,
} from "react";

type Overseer = {
  market: string;

  infinity: number;

  control: number;

  prediction: number;

  aggression: number;

  neural: number;

  phase:
    | "ASCENSION"
    | "OVERSEER"
    | "OMEGA";
};

export default function AIInfinityOverseer() {
  const [rows, setRows] =
    useState<
      Overseer[]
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
        const next: Overseer[] =
          markets.map(
            (market) => {
              const infinity =
                Math.floor(
                  70 +
                    Math.random() *
                      30
                );

              const control =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              const prediction =
                Math.floor(
                  55 +
                    Math.random() *
                      45
                );

              const aggression =
                Math.floor(
                  30 +
                    Math.random() *
                      70
                );

              const neural =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              let phase:
                | "ASCENSION"
                | "OVERSEER"
                | "OMEGA" =
                "ASCENSION";

              if (
                infinity >=
                96
              ) {
                phase =
                  "OMEGA";
              } else if (
                control >=
                85
              ) {
                phase =
                  "OVERSEER";
              }

              return {
                market,

                infinity,

                control,

                prediction,

                aggression,

                neural,

                phase,
              };
            }
          );

        setRows(next);
      };

    generate();

    const interval =
      setInterval(
        generate,
        650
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
          right-[-220px]
          top-[-220px]
          w-[600px]
          h-[600px]
          rounded-full
          bg-purple-500/10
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
              INFINITY OVERSEER
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              FINAL AUTONOMOUS AI SUPREMACY
            </div>
          </div>

          <div
            className="
              px-6
              py-3
              rounded-2xl
              bg-purple-500
              text-white
              font-black
            "
          >
            OMEGA ONLINE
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
                      QUANTUM CONTROL ACTIVE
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
                      title="INFINITY"
                      value={`${row.infinity}%`}
                      color="text-purple-400"
                    />

                    <Metric
                      title="CONTROL"
                      value={`${row.control}%`}
                      color="text-cyan-400"
                    />

                    <Metric
                      title="PREDICT"
                      value={`${row.prediction}%`}
                      color="text-emerald-400"
                    />

                    <Metric
                      title="ATTACK"
                      value={`${row.aggression}%`}
                      color="text-red-400"
                    />

                    <Metric
                      title="NEURAL"
                      value={`${row.neural}%`}
                      color="text-yellow-400"
                    />

                    <div
                      className={`
                        px-5
                        py-3
                        rounded-2xl
                        font-black
                        ${
                          row.phase ===
                          "OMEGA"
                            ? "bg-red-500 text-white"
                            : row.phase ===
                                "OVERSEER"
                              ? "bg-purple-500 text-white"
                              : "bg-cyan-500 text-black"
                        }
                      `}
                    >
                      {
                        row.phase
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
                        bg-purple-400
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