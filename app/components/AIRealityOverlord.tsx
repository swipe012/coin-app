"use client";

import {
  useEffect,
  useState,
} from "react";

type Overlord = {
  market: string;

  realityPower: number;

  whaleDomination: number;

  liquidityControl: number;

  sentimentHack: number;

  predictionAccuracy: number;

  mode:
    | "ABSOLUTE"
    | "CONTROL"
    | "STEALTH";

  direction:
    | "LONG"
    | "SHORT";
};

export default function AIRealityOverlord() {
  const [rows, setRows] =
    useState<
      Overlord[]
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
        const next: Overlord[] =
          markets.map(
            (market) => {
              const realityPower =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              const whaleDomination =
                Math.floor(
                  40 +
                    Math.random() *
                      60
                );

              const liquidityControl =
                Math.floor(
                  30 +
                    Math.random() *
                      70
                );

              const sentimentHack =
                Math.floor(
                  40 +
                    Math.random() *
                      60
                );

              const predictionAccuracy =
                Math.floor(
                  70 +
                    Math.random() *
                      30
                );

              let mode:
                | "ABSOLUTE"
                | "CONTROL"
                | "STEALTH" =
                "CONTROL";

              if (
                realityPower >=
                94
              ) {
                mode =
                  "ABSOLUTE";
              } else if (
                liquidityControl >=
                85
              ) {
                mode =
                  "STEALTH";
              }

              return {
                market,

                realityPower,

                whaleDomination,

                liquidityControl,

                sentimentHack,

                predictionAccuracy,

                mode,

                direction:
                  predictionAccuracy >=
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
        1400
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
        bg-zinc-900/80
        backdrop-blur-2xl
        p-6
      "
    >
      <div
        className="
          absolute
          top-[-150px]
          right-[-150px]
          w-[420px]
          h-[420px]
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
              REALITY OVERLORD
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              MARKET REALITY MANIPULATION AI
            </div>
          </div>

          <div
            className="
              px-5
              py-3
              rounded-2xl
              bg-fuchsia-500
              text-white
              font-black
            "
          >
            OVERLORD ACTIVE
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
                      DIRECTION:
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
                      title="REALITY"
                      value={`${row.realityPower}%`}
                      color="text-fuchsia-400"
                    />

                    <Metric
                      title="WHALE"
                      value={`${row.whaleDomination}%`}
                      color="text-cyan-400"
                    />

                    <Metric
                      title="LIQUID"
                      value={`${row.liquidityControl}%`}
                      color="text-yellow-400"
                    />

                    <Metric
                      title="HACK"
                      value={`${row.sentimentHack}%`}
                      color="text-red-400"
                    />

                    <Metric
                      title="AI ACC"
                      value={`${row.predictionAccuracy}%`}
                      color="text-green-400"
                    />

                    <div
                      className={`
                        px-5
                        py-3
                        rounded-2xl
                        font-black
                        ${
                          row.mode ===
                          "ABSOLUTE"
                            ? "bg-red-500 text-white"
                            : row.mode ===
                                "STEALTH"
                              ? "bg-zinc-700 text-white"
                              : "bg-fuchsia-500 text-white"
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
                        bg-fuchsia-400
                      "
                      style={{
                        width: `${row.realityPower}%`,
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