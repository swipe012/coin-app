"use client";

import {
  useEffect,
  useState,
} from "react";

type WhaleRow = {
  market: string;

  whaleBuy: number;

  whaleSell: number;

  hiddenOrder: number;

  manipulation: number;

  aiTracking: number;

  state:
    | "FOLLOW"
    | "WATCH"
    | "DANGER";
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

export default function AIWhaleRadar() {
  const [rows, setRows] =
    useState<
      WhaleRow[]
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
          WhaleRow[] =
          markets.map(
            (
              market
            ) => {
              const whaleBuy =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const whaleSell =
                Math.floor(
                  10 +
                    Math.random() *
                      70
                );

              const hiddenOrder =
                Math.floor(
                  30 +
                    Math.random() *
                      70
                );

              const manipulation =
                Math.floor(
                  20 +
                    Math.random() *
                      70
                );

              const aiTracking =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              let state:
                | "FOLLOW"
                | "WATCH"
                | "DANGER" =
                "WATCH";

              if (
                manipulation >=
                70
              ) {
                state =
                  "DANGER";
              } else if (
                whaleBuy >=
                  80 &&
                aiTracking >=
                  80
              ) {
                state =
                  "FOLLOW";
              }

              return {
                market,

                whaleBuy,

                whaleSell,

                hiddenOrder,

                manipulation,

                aiTracking,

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
        1400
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
              WHALE RADAR
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              MARKET MANIPULATION AI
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
            WHALE TRACKING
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
                      WHALE DETECTION SYSTEM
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
                      title="BUY"
                      value={`${row.whaleBuy}%`}
                      color="text-emerald-400"
                    />

                    <Metric
                      title="SELL"
                      value={`${row.whaleSell}%`}
                      color="text-red-400"
                    />

                    <Metric
                      title="HIDDEN"
                      value={`${row.hiddenOrder}%`}
                      color="text-cyan-400"
                    />

                    <Metric
                      title="FAKE"
                      value={`${row.manipulation}%`}
                      color="text-yellow-400"
                    />

                    <Metric
                      title="TRACK"
                      value={`${row.aiTracking}%`}
                      color="text-fuchsia-400"
                    />

                    <div
                      className={`
                        px-5
                        py-3
                        rounded-2xl
                        font-black
                        ${
                          row.state ===
                          "DANGER"
                            ? "bg-red-500 text-white"
                            : row.state ===
                                "FOLLOW"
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
                        width: `${row.aiTracking}%`,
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