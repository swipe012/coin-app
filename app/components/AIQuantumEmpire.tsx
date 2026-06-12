"use client";

import {
  useEffect,
  useState,
} from "react";

type Empire = {
  market: string;

  empirePower: number;

  aiExpansion: number;

  domination: number;

  liquidity: number;

  quantumField: number;

  phase:
    | "BUILD"
    | "CONQUER"
    | "EMPIRE";
};

export default function AIQuantumEmpire() {
  const [rows, setRows] =
    useState<
      Empire[]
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
        const next: Empire[] =
          markets.map(
            (market) => {
              const empirePower =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              const aiExpansion =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const domination =
                Math.floor(
                  40 +
                    Math.random() *
                      60
                );

              const liquidity =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const quantumField =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              let phase:
                | "BUILD"
                | "CONQUER"
                | "EMPIRE" =
                "BUILD";

              if (
                empirePower >=
                96
              ) {
                phase =
                  "EMPIRE";
              } else if (
                domination >=
                85
              ) {
                phase =
                  "CONQUER";
              }

              return {
                market,

                empirePower,

                aiExpansion,

                domination,

                liquidity,

                quantumField,

                phase,
              };
            }
          );

        setRows(next);
      };

    generate();

    const interval =
      setInterval(
        generate,
        400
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
          top-[-260px]
          w-[700px]
          h-[700px]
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
              QUANTUM EMPIRE
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              AI MARKET DOMINATION CORE
            </div>
          </div>

          <div
            className="
              px-6
              py-3
              rounded-2xl
              bg-yellow-400
              text-black
              font-black
            "
          >
            EMPIRE ACTIVE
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
                      AI CONQUEST RUNNING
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
                      title="EMPIRE"
                      value={`${row.empirePower}%`}
                      color="text-yellow-400"
                    />

                    <Metric
                      title="EXPAND"
                      value={`${row.aiExpansion}%`}
                      color="text-cyan-400"
                    />

                    <Metric
                      title="DOM"
                      value={`${row.domination}%`}
                      color="text-red-400"
                    />

                    <Metric
                      title="LIQ"
                      value={`${row.liquidity}%`}
                      color="text-emerald-400"
                    />

                    <Metric
                      title="FIELD"
                      value={`${row.quantumField}%`}
                      color="text-purple-400"
                    />

                    <div
                      className={`
                        px-5
                        py-3
                        rounded-2xl
                        font-black
                        ${
                          row.phase ===
                          "EMPIRE"
                            ? "bg-red-500 text-white"
                            : row.phase ===
                                "CONQUER"
                              ? "bg-yellow-400 text-black"
                              : "bg-zinc-700 text-white"
                        }
                      `}
                    >
                      {
                        row.phase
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
                        width: `${row.empirePower}%`,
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