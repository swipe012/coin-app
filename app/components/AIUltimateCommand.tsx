"use client";

import {
  useEffect,
  useState,
} from "react";

type CommandRow = {
  market: string;

  command: number;

  neural: number;

  future: number;

  execution: number;

  dominance: number;

  state:
    | "READY"
    | "ULTIMATE"
    | "GODLIKE";
};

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
          text-xs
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

export default function AIUltimateCommand() {
  const [rows, setRows] =
    useState<
      CommandRow[]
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
        const next:
          CommandRow[] =
          markets.map(
            (
              market
            ) => {
              const command =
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

              const future =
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

              const dominance =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              let state:
                | "READY"
                | "ULTIMATE"
                | "GODLIKE" =
                "READY";

              if (
                command >=
                97
              ) {
                state =
                  "GODLIKE";
              } else if (
                dominance >=
                85
              ) {
                state =
                  "ULTIMATE";
              }

              return {
                market,

                command,

                neural,

                future,

                execution,

                dominance,

                state,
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
          bottom-[-500px]
          w-[1000px]
          h-[1000px]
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
              ULTIMATE COMMAND
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              ABSOLUTE CONTROL AI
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
            COMMAND ONLINE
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
                      AI COMMAND ACTIVE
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
                      title="COMMAND"
                      value={`${row.command}%`}
                      color="text-fuchsia-400"
                    />

                    <Metric
                      title="NEURAL"
                      value={`${row.neural}%`}
                      color="text-cyan-400"
                    />

                    <Metric
                      title="FUTURE"
                      value={`${row.future}%`}
                      color="text-emerald-400"
                    />

                    <Metric
                      title="EXEC"
                      value={`${row.execution}%`}
                      color="text-red-400"
                    />

                    <Metric
                      title="DOM"
                      value={`${row.dominance}%`}
                      color="text-yellow-400"
                    />

                    <div
                      className={`
                        px-5
                        py-3
                        rounded-2xl
                        font-black
                        ${
                          row.state ===
                          "GODLIKE"
                            ? "bg-red-500 text-white"
                            : row.state ===
                                "ULTIMATE"
                              ? "bg-fuchsia-500 text-white"
                              : "bg-zinc-700 text-white"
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
                        width: `${row.command}%`,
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