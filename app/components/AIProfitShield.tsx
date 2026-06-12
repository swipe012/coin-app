"use client";

import {
  useEffect,
  useState,
} from "react";

type ShieldRow = {
  market: string;

  safeProfit: number;

  defense: number;

  transfer: number;

  lock: number;

  stability: number;

  state:
    | "NORMAL"
    | "SHIELD"
    | "FORTRESS";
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

export default function AIProfitShield() {
  const [rows, setRows] =
    useState<
      ShieldRow[]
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
          ShieldRow[] =
          markets.map(
            (
              market
            ) => {
              const safeProfit =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const defense =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const transfer =
                Math.floor(
                  20 +
                    Math.random() *
                      80
                );

              const lock =
                Math.floor(
                  40 +
                    Math.random() *
                      60
                );

              const stability =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              let state:
                | "NORMAL"
                | "SHIELD"
                | "FORTRESS" =
                "NORMAL";

              if (
                defense >=
                95
              ) {
                state =
                  "FORTRESS";
              } else if (
                stability >=
                80
              ) {
                state =
                  "SHIELD";
              }

              return {
                market,

                safeProfit,

                defense,

                transfer,

                lock,

                stability,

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
        1700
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
          w-[1000px]
          h-[1000px]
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
              PROFIT SHIELD
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              SAFE CAPITAL AI
            </div>

          </div>

          <div
            className="
              px-6
              py-3
              rounded-2xl
              bg-yellow-500
              text-black
              font-black
            "
          >
            SHIELD ACTIVE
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
                      SAFE PROFIT DEFENSE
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
                      title="SAFE"
                      value={`${row.safeProfit}%`}
                      color="text-yellow-400"
                    />

                    <Metric
                      title="DEF"
                      value={`${row.defense}%`}
                      color="text-emerald-400"
                    />

                    <Metric
                      title="TRANSFER"
                      value={`${row.transfer}%`}
                      color="text-cyan-400"
                    />

                    <Metric
                      title="LOCK"
                      value={`${row.lock}%`}
                      color="text-red-400"
                    />

                    <Metric
                      title="STABLE"
                      value={`${row.stability}%`}
                      color="text-violet-400"
                    />

                    <div
                      className={`
                        px-5
                        py-3
                        rounded-2xl
                        font-black
                        ${
                          row.state ===
                          "FORTRESS"
                            ? "bg-red-500 text-white"
                            : row.state ===
                                "SHIELD"
                              ? "bg-yellow-500 text-black"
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
                        bg-yellow-400
                      "
                      style={{
                        width: `${row.safeProfit}%`,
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