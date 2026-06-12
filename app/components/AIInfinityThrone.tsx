"use client";

import {
  useEffect,
  useState,
} from "react";

type Throne = {
  market: string;

  thronePower: number;

  aiControl: number;

  collapse: number;

  prediction: number;

  singularity: number;

  mode:
    | "THRONE"
    | "KING"
    | "IMMORTAL";
};

export default function AIInfinityThrone() {
  const [rows, setRows] =
    useState<
      Throne[]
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
              const thronePower =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              const aiControl =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const collapse =
                Math.floor(
                  40 +
                    Math.random() *
                      60
                );

              const prediction =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const singularity =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              let mode:
                | "THRONE"
                | "KING"
                | "IMMORTAL" =
                "THRONE";

              if (
                singularity >=
                97
              ) {
                mode =
                  "IMMORTAL";
              } else if (
                thronePower >=
                85
              ) {
                mode =
                  "KING";
              }

              return {
                market,

                thronePower,

                aiControl,

                collapse,

                prediction,

                singularity,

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
        150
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
          right-[-400px]
          bottom-[-400px]
          w-[1000px]
          h-[1000px]
          rounded-full
          bg-amber-500/10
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
              INFINITY THRONE
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              IMMORTAL MARKET DOMINATION AI
            </div>

          </div>

          <div
            className="
              px-6
              py-3
              rounded-2xl
              bg-amber-500
              text-black
              font-black
            "
          >
            THRONE ACTIVE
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
                      MARKET DOMINATION FIELD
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
                      title="THRONE"
                      value={`${row.thronePower}%`}
                      color="text-amber-400"
                    />

                    <Metric
                      title="CONTROL"
                      value={`${row.aiControl}%`}
                      color="text-cyan-400"
                    />

                    <Metric
                      title="COLLAPSE"
                      value={`${row.collapse}%`}
                      color="text-red-400"
                    />

                    <Metric
                      title="PREDICT"
                      value={`${row.prediction}%`}
                      color="text-emerald-400"
                    />

                    <Metric
                      title="SINGULAR"
                      value={`${row.singularity}%`}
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
                          "IMMORTAL"
                            ? "bg-red-500 text-white"
                            : row.mode ===
                                "KING"
                              ? "bg-amber-500 text-black"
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
                        bg-amber-400
                      "
                      style={{
                        width: `${row.thronePower}%`,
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