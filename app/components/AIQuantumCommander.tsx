"use client";

import {
  useEffect,
  useState,
} from "react";

type Commander = {
  market: string;

  quantumPower: number;

  dominationRate: number;

  aiAccuracy: number;

  liquidityPressure: number;

  whaleThreat: number;

  commanderMode:
    | "COMMANDER"
    | "DOMINATOR"
    | "ERADICATOR";

  execution:
    | "LONG"
    | "SHORT";
};

export default function AIQuantumCommander() {
  const [rows, setRows] =
    useState<
      Commander[]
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
        const next: Commander[] =
          markets.map(
            (market) => {
              const quantumPower =
                Math.floor(
                  70 +
                    Math.random() *
                      30
                );

              const dominationRate =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const aiAccuracy =
                Math.floor(
                  75 +
                    Math.random() *
                      25
                );

              const liquidityPressure =
                Math.floor(
                  40 +
                    Math.random() *
                      60
                );

              const whaleThreat =
                Math.floor(
                  20 +
                    Math.random() *
                      80
                );

              let commanderMode:
                | "COMMANDER"
                | "DOMINATOR"
                | "ERADICATOR" =
                "COMMANDER";

              if (
                quantumPower >=
                95
              ) {
                commanderMode =
                  "ERADICATOR";
              } else if (
                dominationRate >=
                85
              ) {
                commanderMode =
                  "DOMINATOR";
              }

              return {
                market,

                quantumPower,

                dominationRate,

                aiAccuracy,

                liquidityPressure,

                whaleThreat,

                commanderMode,

                execution:
                  aiAccuracy >=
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
        1200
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
        rounded-[40px]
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
          bottom-[-160px]
          right-[-160px]
          w-[500px]
          h-[500px]
          rounded-full
          bg-cyan-500/10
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
              QUANTUM COMMANDER
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              AUTONOMOUS WARFARE AI
            </div>
          </div>

          <div
            className="
              px-6
              py-3
              rounded-2xl
              bg-cyan-500
              text-black
              font-black
            "
          >
            COMMAND ACTIVE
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
                      EXECUTION:
                      {" "}
                      {
                        row.execution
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
                      title="QUANTUM"
                      value={`${row.quantumPower}%`}
                      color="text-cyan-400"
                    />

                    <Metric
                      title="DOM"
                      value={`${row.dominationRate}%`}
                      color="text-purple-400"
                    />

                    <Metric
                      title="AI ACC"
                      value={`${row.aiAccuracy}%`}
                      color="text-green-400"
                    />

                    <Metric
                      title="PRESSURE"
                      value={`${row.liquidityPressure}%`}
                      color="text-yellow-400"
                    />

                    <Metric
                      title="WHALE"
                      value={`${row.whaleThreat}%`}
                      color="text-red-400"
                    />

                    <div
                      className={`
                        px-5
                        py-3
                        rounded-2xl
                        font-black
                        ${
                          row.commanderMode ===
                          "ERADICATOR"
                            ? "bg-red-500 text-white"
                            : row.commanderMode ===
                                "DOMINATOR"
                              ? "bg-purple-500 text-white"
                              : "bg-cyan-500 text-black"
                        }
                      `}
                    >
                      {
                        row.commanderMode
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
                        bg-cyan-400
                      "
                      style={{
                        width: `${row.quantumPower}%`,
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