"use client";

import {
  useEffect,
  useState,
} from "react";

type Heat = {
  market: string;

  score: number;

  volume: number;

  pressure:
    | "EXTREME BUY"
    | "BUY"
    | "NEUTRAL"
    | "SELL";

  strength: number;
};

export default function AIInstitutionalHeatmap() {
  const [data, setData] =
    useState<Heat[]>([]);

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
      "ARB",
      "SUI",
      "WLD",
      "BONK",
    ];

    const generate =
      () => {
        const next: Heat[] =
          markets.map(
            (market) => {
              const score =
                Math.floor(
                  Math.random() *
                    100
                );

              let pressure:
                | "EXTREME BUY"
                | "BUY"
                | "NEUTRAL"
                | "SELL";

              if (
                score >= 85
              ) {
                pressure =
                  "EXTREME BUY";
              } else if (
                score >= 65
              ) {
                pressure =
                  "BUY";
              } else if (
                score >= 45
              ) {
                pressure =
                  "NEUTRAL";
              } else {
                pressure =
                  "SELL";
              }

              return {
                market,

                score,

                pressure,

                volume:
                  Math.floor(
                    100 +
                      Math.random() *
                        900
                  ),

                strength:
                  Math.floor(
                    30 +
                      Math.random() *
                        70
                  ),
              };
            }
          );

        next.sort(
          (a, b) =>
            b.score -
            a.score
        );

        setData(next);
      };

    generate();

    const interval =
      setInterval(
        generate,
        1600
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
          top-[-120px]
          right-[-120px]
          w-[300px]
          h-[300px]
          rounded-full
          bg-orange-500/10
          blur-3xl
        "
      />

      <div
        className="
          relative
          z-10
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
            INSTITUTIONAL HEATMAP
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            SMART MONEY FLOW
            DETECTION ENGINE
          </div>
        </div>

        <div
          className="
            px-5
            py-3
            rounded-2xl
            bg-orange-500
            text-black
            font-black
          "
        >
          LIVE FLOW
        </div>
      </div>

      <div
        className="
          relative
          z-10
          grid
          grid-cols-1
          md:grid-cols-2
          xl:grid-cols-3
          2xl:grid-cols-4
          gap-5
        "
      >
        {data.map(
          (
            item,
            index
          ) => {
            const bg =
              item.score >=
              85
                ? "from-green-500/30 to-emerald-500/10 border-green-500/40"
                : item.score >=
                    65
                  ? "from-cyan-500/20 to-blue-500/10 border-cyan-500/30"
                  : item.score >=
                      45
                    ? "from-yellow-500/20 to-orange-500/10 border-yellow-500/30"
                    : "from-red-500/20 to-red-900/10 border-red-500/30";

            const textColor =
              item.score >=
              65
                ? "text-green-400"
                : item.score >=
                    45
                  ? "text-yellow-400"
                  : "text-red-400";

            return (
              <div
                key={index}
                className={`
                  rounded-3xl
                  border
                  bg-gradient-to-br
                  p-5
                  ${bg}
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
                      text-3xl
                      font-black
                    "
                  >
                    {
                      item.market
                    }
                  </div>

                  <div
                    className={`
                      text-lg
                      font-black
                      ${textColor}
                    `}
                  >
                    {
                      item.score
                    }
                  </div>
                </div>

                <div
                  className="
                    mt-5
                    text-sm
                    text-zinc-400
                    font-bold
                  "
                >
                  PRESSURE
                </div>

                <div
                  className={`
                    mt-1
                    text-xl
                    font-black
                    ${textColor}
                  `}
                >
                  {
                    item.pressure
                  }
                </div>

                <div className="mt-5">
                  <div
                    className="
                      flex
                      justify-between
                      mb-2
                    "
                  >
                    <span
                      className="
                        text-zinc-400
                        font-bold
                      "
                    >
                      INSTITUTION FLOW
                    </span>

                    <span
                      className="
                        font-black
                      "
                    >
                      {
                        item.volume
                      }
                      M
                    </span>
                  </div>

                  <div
                    className="
                      h-3
                      rounded-full
                      bg-black/30
                      overflow-hidden
                    "
                  >
                    <div
                      className="
                        h-full
                        bg-orange-400
                      "
                      style={{
                        width: `${item.strength}%`,
                      }}
                    />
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