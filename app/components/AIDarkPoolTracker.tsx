"use client";

import {
  useEffect,
  useState,
} from "react";

type DarkPool = {
  market: string;

  hiddenBuy: number;

  hiddenSell: number;

  stealthIndex: number;

  institution:
    | "BLACKROCK"
    | "JUMP"
    | "CITADEL"
    | "GALAXY";

  pressure:
    | "BUY PRESSURE"
    | "SELL PRESSURE"
    | "NEUTRAL";

  executionRisk: number;
};

export default function AIDarkPoolTracker() {
  const [rows, setRows] =
    useState<DarkPool[]>(
      []
    );

  useEffect(() => {
    const markets = [
      "BTC",
      "ETH",
      "SOL",
      "XRP",
      "DOGE",
      "SEI",
      "ONDO",
      "PEPE",
    ];

    const institutions =
      [
        "BLACKROCK",
        "JUMP",
        "CITADEL",
        "GALAXY",
      ] as const;

    const generate =
      () => {
        const next: DarkPool[] =
          markets.map(
            (market) => {
              const hiddenBuy =
                Math.floor(
                  100 +
                    Math.random() *
                      5000
                );

              const hiddenSell =
                Math.floor(
                  100 +
                    Math.random() *
                      5000
                );

              const stealthIndex =
                Math.floor(
                  40 +
                    Math.random() *
                      60
                );

              const executionRisk =
                Math.floor(
                  Math.random() *
                    100
                );

              let pressure:
                | "BUY PRESSURE"
                | "SELL PRESSURE"
                | "NEUTRAL" =
                "NEUTRAL";

              if (
                hiddenBuy >
                hiddenSell * 1.2
              ) {
                pressure =
                  "BUY PRESSURE";
              } else if (
                hiddenSell >
                hiddenBuy * 1.2
              ) {
                pressure =
                  "SELL PRESSURE";
              }

              return {
                market,

                hiddenBuy,

                hiddenSell,

                stealthIndex,

                institution:
                  institutions[
                    Math.floor(
                      Math.random() *
                        institutions.length
                    )
                  ],

                pressure,

                executionRisk,
              };
            }
          );

        setRows(next);
      };

    generate();

    const interval =
      setInterval(
        generate,
        1800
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
        rounded-[40px]
        border
        border-zinc-800
        bg-zinc-900/80
        backdrop-blur-2xl
        p-6
      "
    >
      <div
        className="
          absolute
          bottom-[-150px]
          right-[-150px]
          w-[420px]
          h-[420px]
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
              DARK POOL TRACKER
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              HIDDEN INSTITUTIONAL FLOW DETECTION
            </div>
          </div>

          <div
            className="
              px-5
              py-3
              rounded-2xl
              bg-emerald-500
              text-black
              font-black
            "
          >
            SHADOW ACTIVE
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
                      {
                        row.institution
                      }
                    </div>
                  </div>

                  <div
                    className="
                      flex
                      items-center
                      gap-6
                    "
                  >
                    <Stat
                      title="HIDDEN BUY"
                      value={row.hiddenBuy.toLocaleString()}
                      color="text-green-400"
                    />

                    <Stat
                      title="HIDDEN SELL"
                      value={row.hiddenSell.toLocaleString()}
                      color="text-red-400"
                    />

                    <Stat
                      title="STEALTH"
                      value={`${row.stealthIndex}%`}
                      color="text-cyan-400"
                    />

                    <div
                      className={`
                        px-5
                        py-3
                        rounded-2xl
                        font-black
                        ${
                          row.pressure ===
                          "BUY PRESSURE"
                            ? "bg-green-500 text-black"
                            : row.pressure ===
                                "SELL PRESSURE"
                              ? "bg-red-500 text-white"
                              : "bg-zinc-700 text-white"
                        }
                      `}
                    >
                      {
                        row.pressure
                      }
                    </div>
                  </div>
                </div>

                <div className="mt-5">
                  <div
                    className="
                      flex
                      items-center
                      justify-between
                      mb-2
                    "
                  >
                    <div
                      className="
                        text-sm
                        text-zinc-500
                        font-bold
                      "
                    >
                      EXECUTION RISK
                    </div>

                    <div className="font-black">
                      {
                        row.executionRisk
                      }
                      %
                    </div>
                  </div>

                  <div
                    className="
                      h-3
                      rounded-full
                      bg-zinc-800
                      overflow-hidden
                    "
                  >
                    <div
                      className="
                        h-full
                        bg-emerald-400
                      "
                      style={{
                        width: `${row.executionRisk}%`,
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

function Stat({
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