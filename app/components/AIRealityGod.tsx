"use client";

import {
  useEffect,
  useState,
} from "react";

type RealityGod = {
  market: string;

  godPower: number;

  futureControl: number;

  timelineShift: number;

  executionForce: number;

  collapseIndex: number;

  state:
    | "WATCHING"
    | "CONTROLLING"
    | "GODMODE";
};

export default function AIRealityGod() {
  const [rows, setRows] =
    useState<
      RealityGod[]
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
              const godPower =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              const futureControl =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const timelineShift =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const executionForce =
                Math.floor(
                  40 +
                    Math.random() *
                      60
                );

              const collapseIndex =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              let state:
                | "WATCHING"
                | "CONTROLLING"
                | "GODMODE" =
                "WATCHING";

              if (
                godPower >=
                97
              ) {
                state =
                  "GODMODE";
              } else if (
                futureControl >=
                85
              ) {
                state =
                  "CONTROLLING";
              }

              return {
                market,

                godPower,

                futureControl,

                timelineShift,

                executionForce,

                collapseIndex,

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
        200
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
          right-[-350px]
          top-[-350px]
          w-[900px]
          h-[900px]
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
              REALITY GOD
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              ABSOLUTE MARKET DOMINATION AI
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
            GOD SYSTEM ONLINE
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
                      TIMELINE CONTROL ACTIVE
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
                      title="GOD"
                      value={`${row.godPower}%`}
                      color="text-fuchsia-400"
                    />

                    <Metric
                      title="FUTURE"
                      value={`${row.futureControl}%`}
                      color="text-cyan-400"
                    />

                    <Metric
                      title="SHIFT"
                      value={`${row.timelineShift}%`}
                      color="text-yellow-400"
                    />

                    <Metric
                      title="EXEC"
                      value={`${row.executionForce}%`}
                      color="text-emerald-400"
                    />

                    <Metric
                      title="COLLAPSE"
                      value={`${row.collapseIndex}%`}
                      color="text-red-400"
                    />

                    <div
                      className={`
                        px-5
                        py-3
                        rounded-2xl
                        font-black
                        ${
                          row.state ===
                          "GODMODE"
                            ? "bg-red-500 text-white"
                            : row.state ===
                                "CONTROLLING"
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
                        width: `${row.godPower}%`,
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