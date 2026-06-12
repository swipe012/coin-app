"use client";

import {
  useEffect,
  useState,
} from "react";

type Reality = {
  market: string;

  reality: number;

  domination: number;

  execution: number;

  neural: number;

  prediction: number;

  status:
    | "STABLE"
    | "MASTER"
    | "ABSOLUTE";
};

export default function AIRealityMaster() {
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
              const reality =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              const domination =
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

              const neural =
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

              let status:
                | "STABLE"
                | "MASTER"
                | "ABSOLUTE" =
                "STABLE";

              if (
                reality >=
                97
              ) {
                status =
                  "ABSOLUTE";
              } else if (
                prediction >=
                85
              ) {
                status =
                  "MASTER";
              }

              return {
                market,

                reality,

                domination,

                execution,

                neural,

                prediction,

                status,
              };
            }
          );

        setRows(next);
      };

    generate();

    const interval =
      setInterval(
        generate,
        40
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
          right-[-500px]
          top-[-500px]
          w-[1000px]
          h-[1000px]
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
              REALITY MASTER
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              MARKET DOMINATION AI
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
            MASTER ACTIVE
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
                      REALITY CONTROL ACTIVE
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
                      title="REALITY"
                      value={`${row.reality}%`}
                      color="text-indigo-400"
                    />

                    <Metric
                      title="DOM"
                      value={`${row.domination}%`}
                      color="text-cyan-400"
                    />

                    <Metric
                      title="EXEC"
                      value={`${row.execution}%`}
                      color="text-red-400"
                    />

                    <Metric
                      title="NEURAL"
                      value={`${row.neural}%`}
                      color="text-emerald-400"
                    />

                    <Metric
                      title="FUTURE"
                      value={`${row.prediction}%`}
                      color="text-yellow-400"
                    />

                    <div
                      className={`
                        px-5
                        py-3
                        rounded-2xl
                        font-black
                        ${
                          row.status ===
                          "ABSOLUTE"
                            ? "bg-red-500 text-white"
                            : row.status ===
                                "MASTER"
                              ? "bg-indigo-500 text-white"
                              : "bg-zinc-700 text-white"
                        }
                      `}
                    >
                      {
                        row.status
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
                        width: `${row.reality}%`,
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