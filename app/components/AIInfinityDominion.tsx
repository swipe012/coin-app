"use client";

import {
  useEffect,
  useState,
} from "react";

type Core = {
  market: string;

  infinity: number;

  ai: number;

  collapse: number;

  future: number;

  dominance: number;

  mode:
    | "CORE"
    | "INFINITY"
    | "TRANSCEND";
};

export default function AIInfinityCore() {
  const [rows, setRows] =
    useState<
      Core[]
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
              const infinity =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              const ai =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const collapse =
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

              const dominance =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              let mode:
                | "CORE"
                | "INFINITY"
                | "TRANSCEND" =
                "CORE";

              if (
                infinity >=
                97
              ) {
                mode =
                  "TRANSCEND";
              } else if (
                dominance >=
                85
              ) {
                mode =
                  "INFINITY";
              }

              return {
                market,

                infinity,

                ai,

                collapse,

                future,

                dominance,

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
        100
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
          top-[-450px]
          w-[1200px]
          h-[1200px]
          rounded-full
          bg-indigo-500/10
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
              INFINITY CORE
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              ABSOLUTE AI MARKET ENGINE
            </div>

          </div>

          <div
            className="
              px-6
              py-3
              rounded-2xl
              bg-indigo-500
              text-white
              font-black
            "
          >
            CORE ONLINE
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
                      INFINITY MARKET LOCK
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
                      title="INF"
                      value={`${row.infinity}%`}
                      color="text-indigo-400"
                    />

                    <Metric
                      title="AI"
                      value={`${row.ai}%`}
                      color="text-cyan-400"
                    />

                    <Metric
                      title="COLLAPSE"
                      value={`${row.collapse}%`}
                      color="text-red-400"
                    />

                    <Metric
                      title="FUTURE"
                      value={`${row.future}%`}
                      color="text-emerald-400"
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
                          row.mode ===
                          "TRANSCEND"
                            ? "bg-red-500 text-white"
                            : row.mode ===
                                "INFINITY"
                              ? "bg-indigo-500 text-white"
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
                        bg-indigo-400
                      "
                      style={{
                        width: `${row.infinity}%`,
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