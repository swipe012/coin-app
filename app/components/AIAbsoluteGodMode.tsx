"use client";

import {
  useEffect,
  useState,
} from "react";

type GodMode = {
  market: string;

  godScore: number;

  futureVision: number;

  whaleErasure: number;

  liquidityHarvest: number;

  neuralAccuracy: number;

  domination:
    | "GOD"
    | "ABSOLUTE"
    | "EXECUTION";

  direction:
    | "LONG"
    | "SHORT";
};

export default function AIAbsoluteGodMode() {
  const [rows, setRows] =
    useState<
      GodMode[]
    >([]);

  useEffect(() => {
    const markets = [
      "BTC",
      "ETH",
      "SOL",
      "XRP",
      "DOGE",
      "SEI",
      "ONDO",
      "PEPE",
    ];

    const generate =
      () => {
        const next: GodMode[] =
          markets.map(
            (market) => {
              const godScore =
                Math.floor(
                  70 +
                    Math.random() *
                      30
                );

              const futureVision =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              const whaleErasure =
                Math.floor(
                  40 +
                    Math.random() *
                      60
                );

              const liquidityHarvest =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const neuralAccuracy =
                Math.floor(
                  75 +
                    Math.random() *
                      25
                );

              let domination:
                | "GOD"
                | "ABSOLUTE"
                | "EXECUTION" =
                "EXECUTION";

              if (
                godScore >=
                95
              ) {
                domination =
                  "GOD";
              } else if (
                neuralAccuracy >=
                92
              ) {
                domination =
                  "ABSOLUTE";
              }

              return {
                market,

                godScore,

                futureVision,

                whaleErasure,

                liquidityHarvest,

                neuralAccuracy,

                domination,

                direction:
                  futureVision >=
                  80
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
        bg-black/70
        backdrop-blur-3xl
        p-6
      "
    >
      <div
        className="
          absolute
          left-[-140px]
          top-[-140px]
          w-[500px]
          h-[500px]
          rounded-full
          bg-purple-500/10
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
              ABSOLUTE GOD MODE
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              FINAL AUTONOMOUS INSTITUTIONAL AI
            </div>
          </div>

          <div
            className="
              px-6
              py-3
              rounded-2xl
              bg-purple-600
              text-white
              font-black
            "
          >
            GOD ENGINE ACTIVE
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
                  bg-zinc-900/40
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
                        row.direction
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
                      title="GOD"
                      value={`${row.godScore}%`}
                      color="text-purple-400"
                    />

                    <Metric
                      title="VISION"
                      value={`${row.futureVision}%`}
                      color="text-cyan-400"
                    />

                    <Metric
                      title="ERASURE"
                      value={`${row.whaleErasure}%`}
                      color="text-red-400"
                    />

                    <Metric
                      title="HARVEST"
                      value={`${row.liquidityHarvest}%`}
                      color="text-yellow-400"
                    />

                    <Metric
                      title="AI ACC"
                      value={`${row.neuralAccuracy}%`}
                      color="text-green-400"
                    />

                    <div
                      className={`
                        px-5
                        py-3
                        rounded-2xl
                        font-black
                        ${
                          row.domination ===
                          "GOD"
                            ? "bg-red-500 text-white"
                            : row.domination ===
                                "ABSOLUTE"
                              ? "bg-purple-500 text-white"
                              : "bg-zinc-700 text-white"
                        }
                      `}
                    >
                      {
                        row.domination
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
                        bg-purple-400
                      "
                      style={{
                        width: `${row.godScore}%`,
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