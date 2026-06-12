"use client";

import {
  useEffect,
  useState,
} from "react";

type Vision = {
  market: string;
  trend: string;
  probability: number;
  aiSignal: string;
};

export default function AIHyperVision() {
  const [
    visions,
    setVisions,
  ] = useState<
    Vision[]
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

    const trends = [
      "BREAKOUT",
      "REVERSAL",
      "BULL RUN",
      "SHORT SQUEEZE",
      "WHALE ENTRY",
      "AI MOMENTUM",
    ];

    const signals = [
      "STRONG LONG",
      "LONG",
      "WATCH",
      "SHORT",
      "STRONG SHORT",
    ];

    const generate =
      () => {
        const data =
          Array.from({
            length: 6,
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

            probability:
              Math.floor(
                50 +
                  Math.random() *
                    50
              ),

            aiSignal:
              signals[
                Math.floor(
                  Math.random() *
                    signals.length
                )
              ],
          }));

        setVisions(data);
      };

    generate();

    const interval =
      setInterval(
        generate,
        2500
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
          bottom-[-120px]
          left-[-120px]
          w-[260px]
          h-[260px]
          rounded-full
          bg-cyan-500/10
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
            AI HYPER VISION
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            MULTI-LAYER MARKET
            PREDICTION ENGINE
          </div>
        </div>

        <div
          className="
            px-5
            py-3
            rounded-2xl
            bg-cyan-500
            text-black
            font-black
          "
        >
          AI SCANNING
        </div>
      </div>

      {/* cards */}

      <div
        className="
          relative
          z-10
          grid
          grid-cols-1
          xl:grid-cols-2
          gap-5
        "
      >
        {visions.map(
          (
            item,
            index
          ) => {
            const bullish =
              item.aiSignal.includes(
                "LONG"
              );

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
                    flex-wrap
                    gap-4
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
                        item.market
                      }
                    </div>

                    <div
                      className="
                        text-zinc-500
                        mt-1
                      "
                    >
                      {
                        item.trend
                      }
                    </div>
                  </div>

                  <div
                    className={`
                      text-2xl
                      font-black
                      ${
                        bullish
                          ? "text-green-400"
                          : "text-red-400"
                      }
                    `}
                  >
                    {
                      item.aiSignal
                    }
                  </div>
                </div>

                {/* probability */}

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
                        text-zinc-500
                        text-sm
                      "
                    >
                      SUCCESS RATE
                    </div>

                    <div
                      className="
                        font-black
                      "
                    >
                      {
                        item.probability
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
                      className={`
                        h-full
                        ${
                          item.probability >=
                          80
                            ? "bg-green-500"
                            : item.probability >=
                                65
                              ? "bg-yellow-400"
                              : "bg-red-500"
                        }
                      `}
                      style={{
                        width: `${item.probability}%`,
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
            AI CORE STATUS
          </div>

          <div
            className="
              text-2xl
              font-black
              mt-2
            "
          >
            QUANTUM ANALYSIS ACTIVE
          </div>
        </div>

        <button
          className="
            px-8
            py-4
            rounded-2xl
            bg-cyan-500
            text-black
            font-black
            hover:scale-105
            transition-all
          "
        >
          OPEN AI MATRIX
        </button>
      </div>
    </div>
  );
}