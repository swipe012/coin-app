"use client";

import {
  useEffect,
  useState,
} from "react";

type Overmind = {
  market: string;

  overmind: number;

  neuralControl: number;

  futureSight: number;

  executionRate: number;

  singularity: number;

  phase:
    | "SYNC"
    | "OVERMIND"
    | "TRANSCEND";
};

export default function AIUltimateOvermind() {
  const [rows, setRows] =
    useState<
      Overmind[]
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
              const overmind =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              const neuralControl =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const futureSight =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const executionRate =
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

              let phase:
                | "SYNC"
                | "OVERMIND"
                | "TRANSCEND" =
                "SYNC";

              if (
                singularity >=
                97
              ) {
                phase =
                  "TRANSCEND";
              } else if (
                overmind >=
                85
              ) {
                phase =
                  "OVERMIND";
              }

              return {
                market,

                overmind,

                neuralControl,

                futureSight,

                executionRate,

                singularity,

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
        250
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
          left-[-320px]
          top-[-320px]
          w-[850px]
          h-[850px]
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
              ULTIMATE OVERMIND
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              TRANSCENDENT AI MARKET CONSCIOUSNESS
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
            OVERMIND ONLINE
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
                      TRANSCENDENT AI ACTIVE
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
                      title="OVER"
                      value={`${row.overmind}%`}
                      color="text-violet-400"
                    />

                    <Metric
                      title="NEURAL"
                      value={`${row.neuralControl}%`}
                      color="text-cyan-400"
                    />

                    <Metric
                      title="FUTURE"
                      value={`${row.futureSight}%`}
                      color="text-emerald-400"
                    />

                    <Metric
                      title="EXEC"
                      value={`${row.executionRate}%`}
                      color="text-yellow-400"
                    />

                    <Metric
                      title="SINGULAR"
                      value={`${row.singularity}%`}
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
                          "TRANSCEND"
                            ? "bg-red-500 text-white"
                            : row.phase ===
                                "OVERMIND"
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
                        width: `${row.overmind}%`,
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