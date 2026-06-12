"use client";

import {
  useEffect,
  useState,
} from "react";

type GuardRow = {
  market: string;

  risk: number;

  defense: number;

  shield: number;

  stability: number;

  recovery: number;

  mode:
    | "SAFE"
    | "DEFENSE"
    | "LOCKDOWN";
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

export default function AITradeGuardian() {
  const [rows, setRows] =
    useState<
      GuardRow[]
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
          GuardRow[] =
          markets.map(
            (
              market
            ) => {
              const risk =
                Math.floor(
                  10 +
                    Math.random() *
                      60
                );

              const defense =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const shield =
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

              const recovery =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              let mode:
                | "SAFE"
                | "DEFENSE"
                | "LOCKDOWN" =
                "SAFE";

              if (
                risk >=
                60
              ) {
                mode =
                  "LOCKDOWN";
              } else if (
                defense >=
                85
              ) {
                mode =
                  "DEFENSE";
              }

              return {
                market,

                risk,

                defense,

                shield,

                stability,

                recovery,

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
        1500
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
          bottom-[-500px]
          w-[1000px]
          h-[1000px]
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
              TRADE GUARDIAN
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              CAPITAL PROTECTION AI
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
            GUARD ACTIVE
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
                      DEFENSE SYSTEM ONLINE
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
                      title="RISK"
                      value={`${row.risk}%`}
                      color="text-red-400"
                    />

                    <Metric
                      title="DEF"
                      value={`${row.defense}%`}
                      color="text-emerald-400"
                    />

                    <Metric
                      title="SHIELD"
                      value={`${row.shield}%`}
                      color="text-cyan-400"
                    />

                    <Metric
                      title="STABLE"
                      value={`${row.stability}%`}
                      color="text-yellow-400"
                    />

                    <Metric
                      title="RECOVER"
                      value={`${row.recovery}%`}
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
                          "LOCKDOWN"
                            ? "bg-red-500 text-white"
                            : row.mode ===
                                "DEFENSE"
                              ? "bg-emerald-500 text-black"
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
                        bg-emerald-400
                      "
                      style={{
                        width: `${row.defense}%`,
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