"use client";

import {
  useEffect,
  useState,
} from "react";

type Omni = {
  market: string;

  omniPower: number;

  prediction: number;

  execution: number;

  dominance: number;

  quantumSync: number;

  state:
    | "ONLINE"
    | "ASCENDED"
    | "OMNIPOTENT";
};

export default function AIOmniCore() {
  const [rows, setRows] =
    useState<
      Omni[]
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
        const next: Omni[] =
          markets.map(
            (market) => {
              const omniPower =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              const prediction =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const execution =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const dominance =
                Math.floor(
                  40 +
                    Math.random() *
                      60
                );

              const quantumSync =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              let state:
                | "ONLINE"
                | "ASCENDED"
                | "OMNIPOTENT" =
                "ONLINE";

              if (
                omniPower >=
                97
              ) {
                state =
                  "OMNIPOTENT";
              } else if (
                dominance >=
                85
              ) {
                state =
                  "ASCENDED";
              }

              return {
                market,

                omniPower,

                prediction,

                execution,

                dominance,

                quantumSync,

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
        350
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
          left-[-300px]
          bottom-[-300px]
          w-[800px]
          h-[800px]
          rounded-full
          bg-blue-500/10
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
              OMNI CORE
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              UNIVERSAL AI CONTROL SYSTEM
            </div>
          </div>

          <div
            className="
              px-6
              py-3
              rounded-2xl
              bg-blue-500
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
                      UNIVERSAL CONTROL ACTIVE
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
                      title="OMNI"
                      value={`${row.omniPower}%`}
                      color="text-blue-400"
                    />

                    <Metric
                      title="PREDICT"
                      value={`${row.prediction}%`}
                      color="text-cyan-400"
                    />

                    <Metric
                      title="EXEC"
                      value={`${row.execution}%`}
                      color="text-emerald-400"
                    />

                    <Metric
                      title="DOM"
                      value={`${row.dominance}%`}
                      color="text-yellow-400"
                    />

                    <Metric
                      title="SYNC"
                      value={`${row.quantumSync}%`}
                      color="text-purple-400"
                    />

                    <div
                      className={`
                        px-5
                        py-3
                        rounded-2xl
                        font-black
                        ${
                          row.state ===
                          "OMNIPOTENT"
                            ? "bg-red-500 text-white"
                            : row.state ===
                                "ASCENDED"
                              ? "bg-blue-500 text-white"
                              : "bg-zinc-700 text-white"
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
                        bg-blue-400
                      "
                      style={{
                        width: `${row.omniPower}%`,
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