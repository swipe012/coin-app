"use client";

import {
  useEffect,
  useState,
} from "react";

type Omega = {
  market: string;

  omega: number;

  neural: number;

  execution: number;

  future: number;

  domination: number;

  status:
    | "NORMAL"
    | "OMEGA"
    | "GODMODE";
};

export default function AIOmegaTerminal() {
  const [rows, setRows] =
    useState<
      Omega[]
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
              const omega =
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

              const execution =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const future =
                Math.floor(
                  40 +
                    Math.random() *
                      60
                );

              const domination =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              let status:
                | "NORMAL"
                | "OMEGA"
                | "GODMODE" =
                "NORMAL";

              if (
                domination >=
                97
              ) {
                status =
                  "GODMODE";
              } else if (
                omega >=
                85
              ) {
                status =
                  "OMEGA";
              }

              return {
                market,

                omega,

                neural,

                execution,

                future,

                domination,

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
        90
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
          right-[-450px]
          bottom-[-450px]
          w-[1200px]
          h-[1200px]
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
              OMEGA TERMINAL
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              GOD LEVEL MARKET CONTROL AI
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
            OMEGA ACTIVE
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
                      OMEGA AI FIELD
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
                      title="OMEGA"
                      value={`${row.omega}%`}
                      color="text-fuchsia-400"
                    />

                    <Metric
                      title="NEURAL"
                      value={`${row.neural}%`}
                      color="text-cyan-400"
                    />

                    <Metric
                      title="EXEC"
                      value={`${row.execution}%`}
                      color="text-emerald-400"
                    />

                    <Metric
                      title="FUTURE"
                      value={`${row.future}%`}
                      color="text-yellow-400"
                    />

                    <Metric
                      title="DOM"
                      value={`${row.domination}%`}
                      color="text-red-400"
                    />

                    <div
                      className={`
                        px-5
                        py-3
                        rounded-2xl
                        font-black
                        ${
                          row.status ===
                          "GODMODE"
                            ? "bg-red-500 text-white"
                            : row.status ===
                                "OMEGA"
                              ? "bg-fuchsia-500 text-white"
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
                        bg-fuchsia-400
                      "
                      style={{
                        width: `${row.omega}%`,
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