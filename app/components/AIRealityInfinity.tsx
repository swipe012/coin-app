"use client";

import {
  useEffect,
  useState,
} from "react";

type Reality = {
  market: string;

  infinity: number;

  reality: number;

  neural: number;

  execution: number;

  future: number;

  mode:
    | "REALITY"
    | "INFINITE"
    | "DIVINE";
};

export default function AIRealityInfinity() {
  const [rows, setRows] =
    useState<
      Reality[]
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

              const reality =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const neural =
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

              const future =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              let mode:
                | "REALITY"
                | "INFINITE"
                | "DIVINE" =
                "REALITY";

              if (
                infinity >=
                97
              ) {
                mode =
                  "DIVINE";
              } else if (
                future >=
                85
              ) {
                mode =
                  "INFINITE";
              }

              return {
                market,

                infinity,

                reality,

                neural,

                execution,

                future,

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
        80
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
          bottom-[-500px]
          w-[1200px]
          h-[1200px]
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
              REALITY INFINITY
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              MULTIVERSE AI CONTROL ENGINE
            </div>

          </div>

          <div
            className="
              px-6
              py-3
              rounded-2xl
              bg-sky-500
              text-black
              font-black
            "
          >
            REALITY ONLINE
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
                      REALITY LOCK ACTIVE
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
                      color="text-sky-400"
                    />

                    <Metric
                      title="REAL"
                      value={`${row.reality}%`}
                      color="text-cyan-400"
                    />

                    <Metric
                      title="NEURAL"
                      value={`${row.neural}%`}
                      color="text-violet-400"
                    />

                    <Metric
                      title="EXEC"
                      value={`${row.execution}%`}
                      color="text-red-400"
                    />

                    <Metric
                      title="FUTURE"
                      value={`${row.future}%`}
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
                          "DIVINE"
                            ? "bg-red-500 text-white"
                            : row.mode ===
                                "INFINITE"
                              ? "bg-sky-500 text-black"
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