"use client";

import {
  useEffect,
  useState,
} from "react";

type Matrix = {
  market: string;

  matrixPower: number;

  realityShift: number;

  dominance: number;

  probability: number;

  collapse: number;

  mode:
    | "SYNC"
    | "DOMINATE"
    | "ERASE";
};

export default function AIRealityMatrix() {
  const [rows, setRows] =
    useState<
      Matrix[]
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
        const next: Matrix[] =
          markets.map(
            (market) => {
              const matrixPower =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              const realityShift =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const dominance =
                Math.floor(
                  40 +
                    Math.random() *
                      60
                );

              const probability =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const collapse =
                Math.floor(
                  20 +
                    Math.random() *
                      80
                );

              let mode:
                | "SYNC"
                | "DOMINATE"
                | "ERASE" =
                "SYNC";

              if (
                collapse >=
                95
              ) {
                mode =
                  "ERASE";
              } else if (
                dominance >=
                85
              ) {
                mode =
                  "DOMINATE";
              }

              return {
                market,

                matrixPower,

                realityShift,

                dominance,

                probability,

                collapse,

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
        500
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
          right-[-260px]
          bottom-[-260px]
          w-[700px]
          h-[700px]
          rounded-full
          bg-pink-500/10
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
              REALITY MATRIX
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              AI DIMENSIONAL CONTROL SYSTEM
            </div>
          </div>

          <div
            className="
              px-6
              py-3
              rounded-2xl
              bg-pink-500
              text-black
              font-black
            "
          >
            MATRIX ONLINE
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
                      REALITY ENGINE ACTIVE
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
                      title="MATRIX"
                      value={`${row.matrixPower}%`}
                      color="text-pink-400"
                    />

                    <Metric
                      title="SHIFT"
                      value={`${row.realityShift}%`}
                      color="text-cyan-400"
                    />

                    <Metric
                      title="DOM"
                      value={`${row.dominance}%`}
                      color="text-emerald-400"
                    />

                    <Metric
                      title="PROB"
                      value={`${row.probability}%`}
                      color="text-yellow-400"
                    />

                    <Metric
                      title="COLLAPSE"
                      value={`${row.collapse}%`}
                      color="text-red-400"
                    />

                    <div
                      className={`
                        px-5
                        py-3
                        rounded-2xl
                        font-black
                        ${
                          row.mode ===
                          "ERASE"
                            ? "bg-red-500 text-white"
                            : row.mode ===
                                "DOMINATE"
                              ? "bg-pink-500 text-black"
                              : "bg-cyan-500 text-black"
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
                        bg-pink-400
                      "
                      style={{
                        width: `${row.matrixPower}%`,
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