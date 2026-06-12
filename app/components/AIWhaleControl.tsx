"use client";

import {
  useEffect,
  useState,
} from "react";

type Whale = {
  market: string;

  whalePower: number;

  absorption: number;

  manipulation: number;

  liquidation: number;

  aiDefense: number;

  status:
    | "TRACKING"
    | "ENGAGED"
    | "DESTROY";

  direction:
    | "LONG"
    | "SHORT";
};

export default function AIWhaleControl() {
  const [rows, setRows] =
    useState<
      Whale[]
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
        const next: Whale[] =
          markets.map(
            (market) => {
              const whalePower =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              const absorption =
                Math.floor(
                  40 +
                    Math.random() *
                      60
                );

              const manipulation =
                Math.floor(
                  30 +
                    Math.random() *
                      70
                );

              const liquidation =
                Math.floor(
                  20 +
                    Math.random() *
                      80
                );

              const aiDefense =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              let status:
                | "TRACKING"
                | "ENGAGED"
                | "DESTROY" =
                "TRACKING";

              if (
                liquidation >=
                90
              ) {
                status =
                  "DESTROY";
              } else if (
                whalePower >=
                80
              ) {
                status =
                  "ENGAGED";
              }

              return {
                market,

                whalePower,

                absorption,

                manipulation,

                liquidation,

                aiDefense,

                status,

                direction:
                  absorption >=
                  70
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
        850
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
          right-[-250px]
          bottom-[-250px]
          w-[700px]
          h-[700px]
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
              WHALE CONTROL
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              REALTIME WHALE DEFENSE SYSTEM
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
            DEFENSE ACTIVE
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
                      flex-wrap
                    "
                  >
                    <Metric
                      title="WHALE"
                      value={`${row.whalePower}%`}
                      color="text-cyan-400"
                    />

                    <Metric
                      title="ABSORB"
                      value={`${row.absorption}%`}
                      color="text-emerald-400"
                    />

                    <Metric
                      title="MANIP"
                      value={`${row.manipulation}%`}
                      color="text-yellow-400"
                    />

                    <Metric
                      title="LIQUID"
                      value={`${row.liquidation}%`}
                      color="text-red-400"
                    />

                    <Metric
                      title="DEFENSE"
                      value={`${row.aiDefense}%`}
                      color="text-purple-400"
                    />

                    <div
                      className={`
                        px-5
                        py-3
                        rounded-2xl
                        font-black
                        ${
                          row.status ===
                          "DESTROY"
                            ? "bg-red-500 text-white"
                            : row.status ===
                                "ENGAGED"
                              ? "bg-orange-500 text-white"
                              : "bg-cyan-500 text-black"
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
                        bg-cyan-400
                      "
                      style={{
                        width: `${row.whalePower}%`,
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