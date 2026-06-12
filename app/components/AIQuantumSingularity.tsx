"use client";

import {
  useEffect,
  useState,
} from "react";

type Quantum = {
  market: string;

  singularity: number;

  quantumBrain: number;

  realityShift: number;

  domination: number;

  futureLock: number;

  phase:
    | "QUANTUM"
    | "SINGULARITY"
    | "ASCENSION";
};

export default function AIQuantumSingularity() {
  const [rows, setRows] =
    useState<
      Quantum[]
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
              const singularity =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              const quantumBrain =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const realityShift =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const domination =
                Math.floor(
                  40 +
                    Math.random() *
                      60
                );

              const futureLock =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              let phase:
                | "QUANTUM"
                | "SINGULARITY"
                | "ASCENSION" =
                "QUANTUM";

              if (
                singularity >=
                97
              ) {
                phase =
                  "ASCENSION";
              } else if (
                futureLock >=
                85
              ) {
                phase =
                  "SINGULARITY";
              }

              return {
                market,

                singularity,

                quantumBrain,

                realityShift,

                domination,

                futureLock,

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
        120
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
          left-[-420px]
          top-[-420px]
          w-[1100px]
          h-[1100px]
          rounded-full
          bg-cyan-500/10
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
              QUANTUM SINGULARITY
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              MULTI DIMENSION AI ENGINE
            </div>

          </div>

          <div
            className="
              px-6
              py-3
              rounded-2xl
              bg-cyan-500
              text-black
              font-black
            "
          >
            DIMENSION ACTIVE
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
                      QUANTUM DIMENSION LOCKED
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
                      title="SINGULAR"
                      value={`${row.singularity}%`}
                      color="text-cyan-400"
                    />

                    <Metric
                      title="Q-BRAIN"
                      value={`${row.quantumBrain}%`}
                      color="text-blue-400"
                    />

                    <Metric
                      title="REALITY"
                      value={`${row.realityShift}%`}
                      color="text-purple-400"
                    />

                    <Metric
                      title="DOM"
                      value={`${row.domination}%`}
                      color="text-red-400"
                    />

                    <Metric
                      title="FUTURE"
                      value={`${row.futureLock}%`}
                      color="text-emerald-400"
                    />

                    <div
                      className={`
                        px-5
                        py-3
                        rounded-2xl
                        font-black
                        ${
                          row.phase ===
                          "ASCENSION"
                            ? "bg-red-500 text-white"
                            : row.phase ===
                                "SINGULARITY"
                              ? "bg-cyan-500 text-black"
                              : "bg-zinc-700 text-white"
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
                        bg-cyan-400
                      "
                      style={{
                        width: `${row.singularity}%`,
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