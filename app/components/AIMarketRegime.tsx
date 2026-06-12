"use client";

import {
  useEffect,
  useState,
} from "react";

type Regime = {
  market: string;

  trend:
    | "BULL"
    | "BEAR"
    | "SIDEWAYS";

  volatility: number;

  dominance: number;

  aiScore: number;
};

export default function AIMarketRegime() {
  const [data, setData] =
    useState<Regime[]>(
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
      "PEPE",
      "ONDO",
    ];

    const trends: (
      | "BULL"
      | "BEAR"
      | "SIDEWAYS"
    )[] = [
      "BULL",
      "BEAR",
      "SIDEWAYS",
    ];

    const generate =
      () => {
        const next: Regime[] =
          Array.from({
            length: 8,
          }).map(() => ({
            market:
              markets[
                Math.floor(
                  Math.random() *
                    markets.length
                )
              ],

            trend:
              trends[
                Math.floor(
                  Math.random() *
                    trends.length
                )
              ],

            volatility:
              Number(
                (
                  Math.random() *
                    10 +
                  1
                ).toFixed(2)
              ),

            dominance:
              Number(
                (
                  Math.random() *
                    100
                ).toFixed(1)
              ),

            aiScore:
              Math.floor(
                60 +
                  Math.random() *
                    40
              ),
          }));

        setData(next);
      };

    generate();

    const interval =
      setInterval(
        generate,
        2400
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
      {/* glow */}

      <div
        className="
          absolute
          top-[-120px]
          right-[-120px]
          w-[320px]
          h-[320px]
          rounded-full
          bg-purple-500/10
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
          mb-8
        "
      >
        <div>
          <div
            className="
              text-4xl
              font-black
            "
          >
            MARKET REGIME AI
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            MARKET PHASE
            CLASSIFICATION ENGINE
          </div>
        </div>

        <div
          className="
            px-5
            py-3
            rounded-2xl
            bg-purple-500
            text-white
            font-black
          "
        >
          REGIME LIVE
        </div>
      </div>

      {/* cards */}

      <div
        className="
          relative
          z-10
          grid
          grid-cols-1
          md:grid-cols-2
          xl:grid-cols-4
          gap-5
        "
      >
        {data.map(
          (
            item,
            index
          ) => {
            const trendColor =
              item.trend ===
              "BULL"
                ? "text-green-400"
                : item.trend ===
                    "BEAR"
                  ? "text-red-400"
                  : "text-yellow-400";

            const badgeColor =
              item.trend ===
              "BULL"
                ? "bg-green-500 text-black"
                : item.trend ===
                    "BEAR"
                  ? "bg-red-500 text-white"
                  : "bg-yellow-500 text-black";

            return (
              <div
                key={index}
                className="
                  rounded-3xl
                  border
                  border-zinc-800
                  bg-black/20
                  p-5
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
                      px-3
                      py-1
                      rounded-xl
                      text-xs
                      font-black
                      ${badgeColor}
                    `}
                  >
                    {
                      item.trend
                    }
                  </div>
                </div>

                <div className="mt-5">
                  <div
                    className="
                      text-zinc-500
                      text-sm
                    "
                  >
                    MARKET STATE
                  </div>

                  <div
                    className={`
                      text-3xl
                      font-black
                      mt-2
                      ${trendColor}
                    `}
                  >
                    {
                      item.trend
                    }
                  </div>
                </div>

                <div className="mt-5">
                  <div
                    className="
                      flex
                      items-center
                      justify-between
                    "
                  >
                    <div
                      className="
                        text-zinc-400
                        font-bold
                      "
                    >
                      VOLATILITY
                    </div>

                    <div
                      className="
                        font-black
                      "
                    >
                      {
                        item.volatility
                      }
                      %
                    </div>
                  </div>
                </div>

                <div className="mt-4">
                  <div
                    className="
                      flex
                      items-center
                      justify-between
                    "
                  >
                    <div
                      className="
                        text-zinc-400
                        font-bold
                      "
                    >
                      DOMINANCE
                    </div>

                    <div
                      className="
                        font-black
                      "
                    >
                      {
                        item.dominance
                      }
                      %
                    </div>
                  </div>
                </div>

                {/* ai score */}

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
                        text-zinc-400
                        font-bold
                      "
                    >
                      AI SCORE
                    </div>

                    <div
                      className="
                        font-black
                      "
                    >
                      {
                        item.aiScore
                      }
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
                        bg-purple-500
                      "
                      style={{
                        width: `${item.aiScore}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          }
        )}
      </div>

      {/* footer */}

      <div
        className="
          relative
          z-10
          mt-6
          rounded-3xl
          border
          border-zinc-800
          bg-black/20
          p-5
          flex
          items-center
          justify-between
          flex-wrap
          gap-4
        "
      >
        <div>
          <div
            className="
              text-zinc-500
              text-sm
            "
          >
            AI MARKET STATE
          </div>

          <div
            className="
              text-2xl
              font-black
              mt-2
            "
          >
            MARKET CLASSIFIER ACTIVE
          </div>
        </div>

        <button
          className="
            px-8
            py-4
            rounded-2xl
            bg-purple-500
            text-white
            font-black
            hover:scale-105
            transition-all
          "
        >
          OPEN REGIME MAP
        </button>
      </div>
    </div>
  );
}