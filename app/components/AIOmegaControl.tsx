"use client";

import {
  useEffect,
  useState,
} from "react";

type Omega = {
  market: string;

  omegaScore: number;

  dominance: number;

  fearControl: number;

  liquidityLock: number;

  aiState:
    | "OMEGA"
    | "HUNTER"
    | "STEALTH";

  direction:
    | "LONG"
    | "SHORT";
};

export default function AIOmegaControl() {
  const [rows, setRows] =
    useState<Omega[]>(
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

    const generate =
      () => {
        const next: Omega[] =
          markets.map(
            (market) => {
              const omegaScore =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              const dominance =
                Math.floor(
                  40 +
                    Math.random() *
                      60
                );

              const fearControl =
                Math.floor(
                  30 +
                    Math.random() *
                      70
                );

              const liquidityLock =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              let aiState:
                | "OMEGA"
                | "HUNTER"
                | "STEALTH" =
                "HUNTER";

              if (
                omegaScore >=
                92
              ) {
                aiState =
                  "OMEGA";
              } else if (
                fearControl >=
                80
              ) {
                aiState =
                  "STEALTH";
              }

              return {
                market,

                omegaScore,

                dominance,

                fearControl,

                liquidityLock,

                aiState,

                direction:
                  dominance >=
                  60
                    ? "LONG"
                    : "SHORT",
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
          right-[-140px]
          bottom-[-140px]
          w-[420px]
          h-[420px]
          rounded-full
          bg-red-500/10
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
              OMEGA CONTROL
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              FINAL MARKET DOMINATION ENGINE
            </div>
          </div>

          <div
            className="
              px-5
              py-3
              rounded-2xl
              bg-red-500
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
                      DIRECTION:
                      {" "}
                      {
                        row.direction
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
                    <Metric
                      title="OMEGA"
                      value={`${row.omegaScore}%`}
                      color="text-red-400"
                    />

                    <Metric
                      title="DOM"
                      value={`${row.dominance}%`}
                      color="text-cyan-400"
                    />

                    <Metric
                      title="FEAR"
                      value={`${row.fearControl}%`}
                      color="text-yellow-400"
                    />

                    <Metric
                      title="LOCK"
                      value={`${row.liquidityLock}%`}
                      color="text-green-400"
                    />

                    <div
                      className={`
                        px-5
                        py-3
                        rounded-2xl
                        font-black
                        ${
                          row.aiState ===
                          "OMEGA"
                            ? "bg-red-500 text-white"
                            : row.aiState ===
                                "STEALTH"
                              ? "bg-zinc-700 text-white"
                              : "bg-orange-500 text-black"
                        }
                      `}
                    >
                      {
                        row.aiState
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
                        bg-red-400
                      "
                      style={{
                        width: `${row.omegaScore}%`,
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