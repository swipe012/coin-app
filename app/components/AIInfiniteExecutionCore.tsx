"use client";

import {
  useEffect,
  useState,
} from "react";

type InfiniteCore = {
  market: string;

  infinitePower: number;

  executionSync: number;

  marketControl: number;

  aiEvolution: number;

  destructionLevel: number;

  mode:
    | "INFINITE"
    | "OMEGA"
    | "ANNIHILATION";

  signal:
    | "LONG"
    | "SHORT";
};

export default function AIInfiniteExecutionCore() {
  const [rows, setRows] =
    useState<
      InfiniteCore[]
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
        const next: InfiniteCore[] =
          markets.map(
            (market) => {
              const infinitePower =
                Math.floor(
                  75 +
                    Math.random() *
                      25
                );

              const executionSync =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              const marketControl =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const aiEvolution =
                Math.floor(
                  70 +
                    Math.random() *
                      30
                );

              const destructionLevel =
                Math.floor(
                  30 +
                    Math.random() *
                      70
                );

              let mode:
                | "INFINITE"
                | "OMEGA"
                | "ANNIHILATION" =
                "INFINITE";

              if (
                infinitePower >=
                96
              ) {
                mode =
                  "ANNIHILATION";
              } else if (
                aiEvolution >=
                92
              ) {
                mode =
                  "OMEGA";
              }

              return {
                market,

                infinitePower,

                executionSync,

                marketControl,

                aiEvolution,

                destructionLevel,

                mode,

                signal:
                  executionSync >=
                  85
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
        1000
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
          top-[-200px]
          left-[-200px]
          w-[550px]
          h-[550px]
          rounded-full
          bg-emerald-500/10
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
              INFINITE EXECUTION CORE
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              SELF EVOLVING AUTONOMOUS ENGINE
            </div>
          </div>

          <div
            className="
              px-6
              py-3
              rounded-2xl
              bg-emerald-500
              text-black
              font-black
            "
          >
            CORE ONLINE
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
                      SIGNAL:
                      {" "}
                      {
                        row.signal
                      }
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
                      title="INFINITE"
                      value={`${row.infinitePower}%`}
                      color="text-emerald-400"
                    />

                    <Metric
                      title="SYNC"
                      value={`${row.executionSync}%`}
                      color="text-cyan-400"
                    />

                    <Metric
                      title="CONTROL"
                      value={`${row.marketControl}%`}
                      color="text-purple-400"
                    />

                    <Metric
                      title="EVOLUTION"
                      value={`${row.aiEvolution}%`}
                      color="text-yellow-400"
                    />

                    <Metric
                      title="DANGER"
                      value={`${row.destructionLevel}%`}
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
                          "ANNIHILATION"
                            ? "bg-red-500 text-white"
                            : row.mode ===
                                "OMEGA"
                              ? "bg-purple-500 text-white"
                              : "bg-emerald-500 text-black"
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
                        bg-emerald-400
                      "
                      style={{
                        width: `${row.infinitePower}%`,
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