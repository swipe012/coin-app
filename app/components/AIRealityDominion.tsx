"use client";

import {
  useEffect,
  useState,
} from "react";

type Dominion = {
  market: string;

  dominationIndex: number;

  aiPressure: number;

  liquidityAbsorb: number;

  futureOverride: number;

  whaleSuppression: number;

  state:
    | "DOMINION"
    | "SUPREME"
    | "EXTINCTION";

  signal:
    | "LONG"
    | "SHORT";
};

export default function AIRealityDominion() {
  const [rows, setRows] =
    useState<
      Dominion[]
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
        const next: Dominion[] =
          markets.map(
            (market) => {
              const dominationIndex =
                Math.floor(
                  70 +
                    Math.random() *
                      30
                );

              const aiPressure =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              const liquidityAbsorb =
                Math.floor(
                  40 +
                    Math.random() *
                      60
                );

              const futureOverride =
                Math.floor(
                  70 +
                    Math.random() *
                      30
                );

              const whaleSuppression =
                Math.floor(
                  30 +
                    Math.random() *
                      70
                );

              let state:
                | "DOMINION"
                | "SUPREME"
                | "EXTINCTION" =
                "DOMINION";

              if (
                dominationIndex >=
                96
              ) {
                state =
                  "EXTINCTION";
              } else if (
                futureOverride >=
                92
              ) {
                state =
                  "SUPREME";
              }

              return {
                market,

                dominationIndex,

                aiPressure,

                liquidityAbsorb,

                futureOverride,

                whaleSuppression,

                state,

                signal:
                  aiPressure >=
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
        900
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
          right-[-220px]
          top-[-220px]
          w-[600px]
          h-[600px]
          rounded-full
          bg-fuchsia-500/10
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
              REALITY DOMINION
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              MARKET CONTROL AI SYSTEM
            </div>
          </div>

          <div
            className="
              px-6
              py-3
              rounded-2xl
              bg-fuchsia-500
              text-white
              font-black
            "
          >
            DOMINION ACTIVE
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
                      title="DOM"
                      value={`${row.dominationIndex}%`}
                      color="text-fuchsia-400"
                    />

                    <Metric
                      title="PRESSURE"
                      value={`${row.aiPressure}%`}
                      color="text-cyan-400"
                    />

                    <Metric
                      title="ABSORB"
                      value={`${row.liquidityAbsorb}%`}
                      color="text-yellow-400"
                    />

                    <Metric
                      title="FUTURE"
                      value={`${row.futureOverride}%`}
                      color="text-green-400"
                    />

                    <Metric
                      title="SUPPRESS"
                      value={`${row.whaleSuppression}%`}
                      color="text-red-400"
                    />

                    <div
                      className={`
                        px-5
                        py-3
                        rounded-2xl
                        font-black
                        ${
                          row.state ===
                          "EXTINCTION"
                            ? "bg-red-500 text-white"
                            : row.state ===
                                "SUPREME"
                              ? "bg-purple-500 text-white"
                              : "bg-fuchsia-500 text-white"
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
                        bg-fuchsia-400
                      "
                      style={{
                        width: `${row.dominationIndex}%`,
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