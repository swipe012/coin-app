"use client";

import {
  useEffect,
  useState,
} from "react";

type AbsoluteExecution = {
  market: string;

  executionPower: number;

  quantumPressure: number;

  liquidityOverride: number;

  aiPrediction: number;

  collapseRisk: number;

  status:
    | "EXECUTION"
    | "OVERDRIVE"
    | "ABSOLUTE";

  signal:
    | "LONG"
    | "SHORT";
};

export default function AIAbsoluteExecution() {
  const [rows, setRows] =
    useState<
      AbsoluteExecution[]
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
        const next: AbsoluteExecution[] =
          markets.map(
            (market) => {
              const executionPower =
                Math.floor(
                  75 +
                    Math.random() *
                      25
                );

              const quantumPressure =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              const liquidityOverride =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const aiPrediction =
                Math.floor(
                  70 +
                    Math.random() *
                      30
                );

              const collapseRisk =
                Math.floor(
                  20 +
                    Math.random() *
                      80
                );

              let status:
                | "EXECUTION"
                | "OVERDRIVE"
                | "ABSOLUTE" =
                "EXECUTION";

              if (
                executionPower >=
                97
              ) {
                status =
                  "ABSOLUTE";
              } else if (
                aiPrediction >=
                92
              ) {
                status =
                  "OVERDRIVE";
              }

              return {
                market,

                executionPower,

                quantumPressure,

                liquidityOverride,

                aiPrediction,

                collapseRisk,

                status,

                signal:
                  quantumPressure >=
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
        650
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
              ABSOLUTE EXECUTION
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              FINAL MARKET CONTROL ENGINE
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
            EXECUTION ONLINE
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
                      title="POWER"
                      value={`${row.executionPower}%`}
                      color="text-indigo-400"
                    />

                    <Metric
                      title="PRESSURE"
                      value={`${row.quantumPressure}%`}
                      color="text-cyan-400"
                    />

                    <Metric
                      title="OVERRIDE"
                      value={`${row.liquidityOverride}%`}
                      color="text-yellow-400"
                    />

                    <Metric
                      title="PREDICT"
                      value={`${row.aiPrediction}%`}
                      color="text-green-400"
                    />

                    <Metric
                      title="RISK"
                      value={`${row.collapseRisk}%`}
                      color="text-red-400"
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
                                "OVERDRIVE"
                              ? "bg-fuchsia-500 text-white"
                              : "bg-indigo-500 text-white"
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