"use client";

import {
  useEffect,
  useState,
} from "react";

type ProfitData = {
  market: string;

  profit: number;

  ai: number;

  execution: number;

  whale: number;

  prediction: number;

  mode:
    | "NORMAL"
    | "SINGULARITY"
    | "ASCENDED";
};

export default function AIProfitSingularity() {
  const [rows, setRows] =
    useState<
      ProfitData[]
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
              const profit =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              const ai =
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

              const whale =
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

              let mode:
                | "NORMAL"
                | "SINGULARITY"
                | "ASCENDED" =
                "NORMAL";

              if (
                profit >=
                97
              ) {
                mode =
                  "ASCENDED";
              } else if (
                prediction >=
                85
              ) {
                mode =
                  "SINGULARITY";
              }

              return {
                market,

                profit,

                ai,

                execution,

                whale,

                prediction,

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
        55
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
          right-[-450px]
          bottom-[-450px]
          w-[1000px]
          h-[1000px]
          rounded-full
          bg-yellow-500/10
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
              PROFIT SINGULARITY
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              MAXIMUM PROFIT AI ENGINE
            </div>

          </div>

          <div
            className="
              px-6
              py-3
              rounded-2xl
              bg-yellow-500
              text-black
              font-black
            "
          >
            PROFIT ONLINE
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
                      PROFIT ENGINE ACTIVE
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
                      title="PROFIT"
                      value={`${row.profit}%`}
                      color="text-yellow-400"
                    />

                    <Metric
                      title="AI"
                      value={`${row.ai}%`}
                      color="text-cyan-400"
                    />

                    <Metric
                      title="EXEC"
                      value={`${row.execution}%`}
                      color="text-red-400"
                    />

                    <Metric
                      title="WHALE"
                      value={`${row.whale}%`}
                      color="text-violet-400"
                    />

                    <Metric
                      title="PREDICT"
                      value={`${row.prediction}%`}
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
                          "ASCENDED"
                            ? "bg-red-500 text-white"
                            : row.mode ===
                                "SINGULARITY"
                              ? "bg-yellow-500 text-black"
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
                        bg-yellow-400
                      "
                      style={{
                        width: `${row.profit}%`,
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