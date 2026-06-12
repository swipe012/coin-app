"use client";

import {
  useEffect,
  useState,
} from "react";

export default function GlobalMarketRadar() {
  const [markets, setMarkets] =
    useState<any[]>([]);

  useEffect(() => {
    const names = [
      "NASDAQ",
      "S&P500",
      "BTC DOM",
      "DXY",
      "USDT.D",
      "GOLD",
      "NIKKEI",
      "KOSPI",
    ];

    const generate =
      () =>
        names.map(
          (name) => {
            const value =
              Number(
                (
                  Math.random() *
                    8 -
                  4
                ).toFixed(2)
              );

            return {
              name,
              value,
              bullish:
                value >= 0,
            };
          }
        );

    setMarkets(
      generate()
    );

    const interval =
      setInterval(() => {
        setMarkets(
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
          right-[-120px]
          bottom-[-120px]
          w-[260px]
          h-[260px]
          rounded-full
          bg-blue-500/10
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
            GLOBAL RADAR
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            MACRO MARKET FLOW
          </div>
        </div>

        <div
          className="
            px-5
            py-3
            rounded-2xl
            bg-blue-500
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
          md:grid-cols-4
          gap-4
        "
      >
        {markets.map(
          (
            item,
            index
          ) => (
            <div
              key={index}
              className={`
                rounded-3xl
                border
                p-5
                transition-all
                duration-500
                ${
                  item.bullish
                    ? "border-green-500/30 bg-green-500/10"
                    : "border-red-500/30 bg-red-500/10"
                }
              `}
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
                    text-sm
                    text-zinc-400
                    font-bold
                  "
                >
                  {
                    item.name
                  }
                </div>

                <div
                  className={`
                    w-2
                    h-2
                    rounded-full
                    animate-pulse
                    ${
                      item.bullish
                        ? "bg-green-400"
                        : "bg-red-400"
                    }
                  `}
                />
              </div>

              <div
                className={`
                  mt-6
                  text-4xl
                  font-black
                  ${
                    item.bullish
                      ? "text-green-400"
                      : "text-red-400"
                  }
                `}
              >
                {item.bullish
                  ? "+"
                  : ""}
                {
                  item.value
                }
                %
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}