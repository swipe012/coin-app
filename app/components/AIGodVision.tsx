"use client";

import {
  useEffect,
  useState,
} from "react";

type GodVision = {
  market: string;

  futureView: number;

  aiFlow: number;

  collapseRisk: number;

  whaleRadar: number;

  neuralField: number;

  mode:
    | "OBSERVE"
    | "CONTROL"
    | "GOD";
};

export default function AIGodVision() {
  const [rows, setRows] =
    useState<
      GodVision[]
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
        const next: GodVision[] =
          markets.map(
            (market) => {
              const futureView =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              const aiFlow =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const collapseRisk =
                Math.floor(
                  20 +
                    Math.random() *
                      80
                );

              const whaleRadar =
                Math.floor(
                  40 +
                    Math.random() *
                      60
                );

              const neuralField =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              let mode:
                | "OBSERVE"
                | "CONTROL"
                | "GOD" =
                "OBSERVE";

              if (
                futureView >=
                97
              ) {
                mode =
                  "GOD";
              } else if (
                aiFlow >=
                85
              ) {
                mode =
                  "CONTROL";
              }

              return {
                market,

                futureView,

                aiFlow,

                collapseRisk,

                whaleRadar,

                neuralField,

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
        450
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
          left-[-260px]
          top-[-260px]
          w-[700px]
          h-[700px]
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
              GOD VISION
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              QUANTUM FUTURE PREDICTION AI
            </div>
          </div>

          <div
            className="
              px-6
              py-3
              rounded-2xl
              bg-cyan-400
              text-black
              font-black
            "
          >
            FUTURE LINKED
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
                      FUTURE TIMELINE ACTIVE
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
                      title="FUTURE"
                      value={`${row.futureView}%`}
                      color="text-cyan-400"
                    />

                    <Metric
                      title="FLOW"
                      value={`${row.aiFlow}%`}
                      color="text-emerald-400"
                    />

                    <Metric
                      title="RISK"
                      value={`${row.collapseRisk}%`}
                      color="text-red-400"
                    />

                    <Metric
                      title="WHALE"
                      value={`${row.whaleRadar}%`}
                      color="text-yellow-400"
                    />

                    <Metric
                      title="FIELD"
                      value={`${row.neuralField}%`}
                      color="text-purple-400"
                    />

                    <div
                      className={`
                        px-5
                        py-3
                        rounded-2xl
                        font-black
                        ${
                          row.mode ===
                          "GOD"
                            ? "bg-red-500 text-white"
                            : row.mode ===
                                "CONTROL"
                              ? "bg-cyan-400 text-black"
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
                        bg-cyan-400
                      "
                      style={{
                        width: `${row.futureView}%`,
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