"use client";

import {
  useEffect,
  useState,
} from "react";

type Absolute = {
  market: string;

  zeroPoint: number;

  aiPressure: number;

  marketFreeze: number;

  collapseWave: number;

  singularity: number;

  mode:
    | "LOCK"
    | "ZERO"
    | "ABSOLUTE";
};

export default function AIAbsoluteZero() {
  const [rows, setRows] =
    useState<
      Absolute[]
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
              const zeroPoint =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              const aiPressure =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const marketFreeze =
                Math.floor(
                  40 +
                    Math.random() *
                      60
                );

              const collapseWave =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const singularity =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              let mode:
                | "LOCK"
                | "ZERO"
                | "ABSOLUTE" =
                "LOCK";

              if (
                singularity >=
                97
              ) {
                mode =
                  "ABSOLUTE";
              } else if (
                zeroPoint >=
                85
              ) {
                mode =
                  "ZERO";
              }

              return {
                market,

                zeroPoint,

                aiPressure,

                marketFreeze,

                collapseWave,

                singularity,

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
        180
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
          left-[-350px]
          bottom-[-350px]
          w-[900px]
          h-[900px]
          rounded-full
          bg-sky-500/10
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
              ABSOLUTE ZERO
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              MARKET FREEZE CONTROL SYSTEM
            </div>

          </div>

          <div
            className="
              px-6
              py-3
              rounded-2xl
              bg-sky-500
              text-white
              font-black
            "
          >
            ZERO FIELD ACTIVE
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
                      QUANTUM FREEZE ACTIVE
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
                      title="ZERO"
                      value={`${row.zeroPoint}%`}
                      color="text-sky-400"
                    />

                    <Metric
                      title="PRESSURE"
                      value={`${row.aiPressure}%`}
                      color="text-cyan-400"
                    />

                    <Metric
                      title="FREEZE"
                      value={`${row.marketFreeze}%`}
                      color="text-blue-400"
                    />

                    <Metric
                      title="WAVE"
                      value={`${row.collapseWave}%`}
                      color="text-red-400"
                    />

                    <Metric
                      title="SINGULAR"
                      value={`${row.singularity}%`}
                      color="text-purple-400"
                    />

                    <div
                      className={`
                        px-5
                        py-3
                        rounded-2xl
                        font-black
                        ${
                          row.mode ===
                          "ABSOLUTE"
                            ? "bg-red-500 text-white"
                            : row.mode ===
                                "ZERO"
                              ? "bg-sky-500 text-white"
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
                        bg-sky-400
                      "
                      style={{
                        width: `${row.zeroPoint}%`,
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