"use client";

import {
  useEffect,
  useState,
} from "react";

type Execution = {
  market: string;

  executionPower: number;

  speed: number;

  accuracy: number;

  dominance: number;

  neuralSync: number;

  state:
    | "ACTIVE"
    | "OVERCLOCK"
    | "GODMODE";
};

export default function AIExecutionDominion() {
  const [rows, setRows] =
    useState<
      Execution[]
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
        const next: Execution[] =
          markets.map(
            (market) => {
              const executionPower =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              const speed =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const accuracy =
                Math.floor(
                  70 +
                    Math.random() *
                      30
                );

              const dominance =
                Math.floor(
                  40 +
                    Math.random() *
                      60
                );

              const neuralSync =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              let state:
                | "ACTIVE"
                | "OVERCLOCK"
                | "GODMODE" =
                "ACTIVE";

              if (
                executionPower >=
                96
              ) {
                state =
                  "GODMODE";
              } else if (
                speed >=
                85
              ) {
                state =
                  "OVERCLOCK";
              }

              return {
                market,

                executionPower,

                speed,

                accuracy,

                dominance,

                neuralSync,

                state,
              };
            }
          );

        setRows(next);
      };

    generate();

    const interval =
      setInterval(
        generate,
        700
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
          left-[-250px]
          top-[-250px]
          w-[700px]
          h-[700px]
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
              EXECUTION DOMINION
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              AI ULTRA EXECUTION ENGINE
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
            EXECUTION LIVE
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
                      EXECUTION AI ONLINE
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
                      title="POWER"
                      value={`${row.executionPower}%`}
                      color="text-indigo-400"
                    />

                    <Metric
                      title="SPEED"
                      value={`${row.speed}%`}
                      color="text-cyan-400"
                    />

                    <Metric
                      title="ACCURACY"
                      value={`${row.accuracy}%`}
                      color="text-emerald-400"
                    />

                    <Metric
                      title="DOMINANCE"
                      value={`${row.dominance}%`}
                      color="text-yellow-400"
                    />

                    <Metric
                      title="SYNC"
                      value={`${row.neuralSync}%`}
                      color="text-pink-400"
                    />

                    <div
                      className={`
                        px-5
                        py-3
                        rounded-2xl
                        font-black
                        ${
                          row.state ===
                          "GODMODE"
                            ? "bg-red-500 text-white"
                            : row.state ===
                                "OVERCLOCK"
                              ? "bg-orange-500 text-white"
                              : "bg-indigo-500 text-white"
                        }
                      `}
                    >
                      {
                        row.state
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
                        width: `${row.executionPower}%`,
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