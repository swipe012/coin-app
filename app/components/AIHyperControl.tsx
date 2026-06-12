"use client";

import {
  useEffect,
  useState,
} from "react";

type HyperRow = {
  market: string;

  control: number;

  execution: number;

  neural: number;

  future: number;

  whale: number;

  mode:
    | "ACTIVE"
    | "HYPER"
    | "OVERLOAD";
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

export default function AIHyperControl() {
  const [rows, setRows] =
    useState<
      HyperRow[]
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
          HyperRow[] =
          markets.map(
            (
              market
            ) => {
              const control =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              const execution =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const neural =
                Math.floor(
                  40 +
                    Math.random() *
                      60
                );

              const future =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const whale =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              let mode:
                | "ACTIVE"
                | "HYPER"
                | "OVERLOAD" =
                "ACTIVE";

              if (
                control >=
                97
              ) {
                mode =
                  "OVERLOAD";
              } else if (
                whale >=
                85
              ) {
                mode =
                  "HYPER";
              }

              return {
                market,

                control,

                execution,

                neural,

                future,

                whale,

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
        1000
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
          left-[-500px]
          top-[-500px]
          w-[1000px]
          h-[1000px]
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
              HYPER CONTROL
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              TOTAL MARKET AI ENGINE
            </div>

          </div>

          <div
            className="
              px-6
              py-3
              rounded-2xl
              bg-cyan-500
              text-black
              font-black
            "
          >
            CONTROL ACTIVE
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
                      HYPER AI ACTIVE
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
                      title="CTRL"
                      value={`${row.control}%`}
                      color="text-cyan-400"
                    />

                    <Metric
                      title="EXEC"
                      value={`${row.execution}%`}
                      color="text-red-400"
                    />

                    <Metric
                      title="NEURAL"
                      value={`${row.neural}%`}
                      color="text-emerald-400"
                    />

                    <Metric
                      title="FUTURE"
                      value={`${row.future}%`}
                      color="text-yellow-400"
                    />

                    <Metric
                      title="WHALE"
                      value={`${row.whale}%`}
                      color="text-violet-400"
                    />

                    <div
                      className={`
                        px-5
                        py-3
                        rounded-2xl
                        font-black
                        ${
                          row.mode ===
                          "OVERLOAD"
                            ? "bg-red-500 text-white"
                            : row.mode ===
                                "HYPER"
                              ? "bg-cyan-500 text-black"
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
                        width: `${row.control}%`,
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