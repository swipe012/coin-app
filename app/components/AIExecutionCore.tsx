"use client";

import {
  useEffect,
  useState,
} from "react";

type ExecutionRow = {
  market: string;

  buyPower: number;

  sellPressure: number;

  executionSpeed: number;

  whaleFlow: number;

  aiConfidence: number;

  state:
    | "EXECUTE"
    | "WATCH"
    | "AVOID";
};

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
          text-xs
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

export default function AIExecutionCore() {
  const [rows, setRows] =
    useState<
      ExecutionRow[]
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
        const next:
          ExecutionRow[] =
          markets.map(
            (
              market
            ) => {
              const buyPower =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const sellPressure =
                Math.floor(
                  10 +
                    Math.random() *
                      70
                );

              const executionSpeed =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const whaleFlow =
                Math.floor(
                  30 +
                    Math.random() *
                      70
                );

              const aiConfidence =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              let state:
                | "EXECUTE"
                | "WATCH"
                | "AVOID" =
                "WATCH";

              if (
                sellPressure >=
                60
              ) {
                state =
                  "AVOID";
              } else if (
                buyPower >=
                  80 &&
                aiConfidence >=
                  80
              ) {
                state =
                  "EXECUTE";
              }

              return {
                market,

                buyPower,

                sellPressure,

                executionSpeed,

                whaleFlow,

                aiConfidence,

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
        1300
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
          w-[1000px]
          h-[1000px]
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
              EXECUTION CORE
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              REAL TRADE EXECUTION AI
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
            LIVE EXECUTION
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
                      AI TRADE EXECUTION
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
                      title="BUY"
                      value={`${row.buyPower}%`}
                      color="text-emerald-400"
                    />

                    <Metric
                      title="SELL"
                      value={`${row.sellPressure}%`}
                      color="text-red-400"
                    />

                    <Metric
                      title="SPEED"
                      value={`${row.executionSpeed}%`}
                      color="text-cyan-400"
                    />

                    <Metric
                      title="WHALE"
                      value={`${row.whaleFlow}%`}
                      color="text-yellow-400"
                    />

                    <Metric
                      title="AI"
                      value={`${row.aiConfidence}%`}
                      color="text-violet-400"
                    />

                    <div
                      className={`
                        px-5
                        py-3
                        rounded-2xl
                        font-black
                        ${
                          row.state ===
                          "AVOID"
                            ? "bg-red-500 text-white"
                            : row.state ===
                                "EXECUTE"
                              ? "bg-emerald-500 text-black"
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
                        bg-emerald-400
                      "
                      style={{
                        width: `${row.buyPower}%`,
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