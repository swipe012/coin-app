"use client";

import {
  useEffect,
  useState,
} from "react";

type Galaxy = {
  market: string;

  galaxyPower: number;

  neuralSync: number;

  prediction: number;

  execution: number;

  domination: number;

  phase:
    | "GALAXY"
    | "COSMIC"
    | "OMEGA";
};

export default function AIHyperGalaxy() {
  const [rows, setRows] =
    useState<
      Galaxy[]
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
              const galaxyPower =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              const neuralSync =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const prediction =
                Math.floor(
                  40 +
                    Math.random() *
                      60
                );

              const execution =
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

              let phase:
                | "GALAXY"
                | "COSMIC"
                | "OMEGA" =
                "GALAXY";

              if (
                domination >=
                97
              ) {
                phase =
                  "OMEGA";
              } else if (
                galaxyPower >=
                85
              ) {
                phase =
                  "COSMIC";
              }

              return {
                market,

                galaxyPower,

                neuralSync,

                prediction,

                execution,

                domination,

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
          left-[-500px]
          top-[-500px]
          w-[1200px]
          h-[1200px]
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
              HYPER GALAXY
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              COSMIC AI DOMINATION ENGINE
            </div>

          </div>

          <div
            className="
              px-6
              py-3
              rounded-2xl
              bg-violet-500
              text-white
              font-black
            "
          >
            COSMIC ACTIVE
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
                      GALAXY FIELD ONLINE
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
                      title="GALAXY"
                      value={`${row.galaxyPower}%`}
                      color="text-violet-400"
                    />

                    <Metric
                      title="SYNC"
                      value={`${row.neuralSync}%`}
                      color="text-cyan-400"
                    />

                    <Metric
                      title="PREDICT"
                      value={`${row.prediction}%`}
                      color="text-yellow-400"
                    />

                    <Metric
                      title="EXEC"
                      value={`${row.execution}%`}
                      color="text-emerald-400"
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
                          row.phase ===
                          "OMEGA"
                            ? "bg-red-500 text-white"
                            : row.phase ===
                                "COSMIC"
                              ? "bg-violet-500 text-white"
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
                        bg-violet-400
                      "
                      style={{
                        width: `${row.galaxyPower}%`,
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