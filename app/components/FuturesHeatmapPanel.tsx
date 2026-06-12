"use client";

import {
  useEffect,
  useState,
} from "react";

export default function FuturesHeatmapPanel() {
  const [cells, setCells] =
    useState<any[]>([]);

  useEffect(() => {
    const symbols = [
      "BTC",
      "ETH",
      "SOL",
      "XRP",
      "DOGE",
      "SEI",
      "PEPE",
      "ONDO",
      "SUI",
      "ARB",
      "WLD",
      "TIA",
    ];

    const generate =
      () =>
        symbols.map(
          (symbol) => {
            const change =
              Number(
                (
                  Math.random() *
                    18 -
                  9
                ).toFixed(2)
              );

            return {
              symbol,
              change,
              volume:
                Math.floor(
                  Math.random() *
                    1000
                ),
            };
          }
        );

    setCells(generate());

    const interval =
      setInterval(() => {
        setCells(
          generate()
        );
      }, 1800);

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
        rounded-[38px]
        border
        border-zinc-800
        bg-zinc-900/80
        backdrop-blur-2xl
        p-6
      "
    >
      {/* glow */}

      <div
        className="
          absolute
          left-[-100px]
          bottom-[-100px]
          w-[240px]
          h-[240px]
          rounded-full
          bg-red-500/10
          blur-3xl
        "
      />

      {/* header */}

      <div
        className="
          relative
          z-10
          flex
          items-center
          justify-between
          mb-6
        "
      >
        <div>
          <div
            className="
              text-4xl
              font-black
            "
          >
            FUTURES HEATMAP
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            MARKET MOMENTUM
            FLOW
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
          LIVE
        </div>
      </div>

      {/* grid */}

      <div
        className="
          relative
          z-10
          grid
          grid-cols-2
          md:grid-cols-3
          xl:grid-cols-4
          gap-4
        "
      >
        {cells.map(
          (
            item,
            index
          ) => {
            const positive =
              item.change >= 0;

            return (
              <div
                key={index}
                className={`
                  relative
                  overflow-hidden
                  rounded-3xl
                  border
                  p-5
                  transition-all
                  duration-500
                  ${
                    positive
                      ? "bg-green-500/15 border-green-500/30"
                      : "bg-red-500/15 border-red-500/30"
                  }
                `}
              >
                {/* bg pulse */}

                <div
                  className={`
                    absolute
                    inset-0
                    opacity-20
                    animate-pulse
                    ${
                      positive
                        ? "bg-green-500"
                        : "bg-red-500"
                    }
                  `}
                />

                <div
                  className="
                    relative
                    z-10
                  "
                >
                  <div
                    className="
                      flex
                      items-center
                      justify-between
                    "
                  >
                    <div
                      className="
                        text-2xl
                        font-black
                      "
                    >
                      {
                        item.symbol
                      }
                    </div>

                    <div
                      className="
                        text-xs
                        text-zinc-300
                      "
                    >
                      VOL
                    </div>
                  </div>

                  <div
                    className={`
                      text-3xl
                      font-black
                      mt-6
                      ${
                        positive
                          ? "text-green-400"
                          : "text-red-400"
                      }
                    `}
                  >
                    {positive
                      ? "+"
                      : ""}
                    {
                      item.change
                    }
                    %
                  </div>

                  <div
                    className="
                      mt-4
                      text-sm
                      text-zinc-400
                    "
                  >
                    {
                      item.volume
                    }
                    M FLOW
                  </div>
                </div>
              </div>
            );
          }
        )}
      </div>
    </div>
  );
}