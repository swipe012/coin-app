"use client";

import {
  useEffect,
  useState,
} from "react";

type Cosmic = {
  market: string;

  cosmic: number;

  neural: number;

  singularity: number;

  execution: number;

  future: number;

  status:
    | "ACTIVE"
    | "COSMIC"
    | "TRANSCEND";
};

export default function AICosmicOverseer() {
  const [rows, setRows] =
    useState<
      Cosmic[]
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
              const cosmic =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              const neural =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const singularity =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const execution =
                Math.floor(
                  40 +
                    Math.random() *
                      60
                );

              const future =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              let status:
                | "ACTIVE"
                | "COSMIC"
                | "TRANSCEND" =
                "ACTIVE";

              if (
                cosmic >=
                97
              ) {
                status =
                  "TRANSCEND";
              } else if (
                future >=
                85
              ) {
                status =
                  "COSMIC";
              }

              return {
                market,

                cosmic,

                neural,

                singularity,

                execution,

                future,

                status,
              };
            }
          );

        setRows(next);
      };

    generate();

    const interval =
      setInterval(
        generate,
        70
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
          right-[-500px]
          top-[-500px]
          w-[1200px]
          h-[1200px]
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
              COSMIC OVERSEER
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              MULTIVERSE QUANTUM AI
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
            OVERSEER ONLINE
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
                      COSMIC AI FIELD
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
                      title="COSMIC"
                      value={`${row.cosmic}%`}
                      color="text-emerald-400"
                    />

                    <Metric
                      title="NEURAL"
                      value={`${row.neural}%`}
                      color="text-cyan-400"
                    />

                    <Metric
                      title="SINGULAR"
                      value={`${row.singularity}%`}
                      color="text-violet-400"
                    />

                    <Metric
                      title="EXEC"
                      value={`${row.execution}%`}
                      color="text-red-400"
                    />

                    <Metric
                      title="FUTURE"
                      value={`${row.future}%`}
                      color="text-yellow-400"
                    />

                    <div
                      className={`
                        px-5
                        py-3
                        rounded-2xl
                        font-black
                        ${
                          row.status ===
                          "TRANSCEND"
                            ? "bg-red-500 text-white"
                            : row.status ===
                                "COSMIC"
                              ? "bg-emerald-500 text-black"
                              : "bg-zinc-700 text-white"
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
                        bg-emerald-400
                      "
                      style={{
                        width: `${row.cosmic}%`,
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