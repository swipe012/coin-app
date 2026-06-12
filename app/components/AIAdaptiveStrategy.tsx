"use client";

import {
  useEffect,
  useState,
} from "react";

type Strategy = {
  name: string;

  market: string;

  confidence: number;

  profitFactor: number;

  drawdown: number;

  mode:
    | "AGGRESSIVE"
    | "DEFENSIVE"
    | "BALANCED";
};

export default function AIAdaptiveStrategy() {
  const [
    strategies,
    setStrategies,
  ] = useState<
    Strategy[]
  >([]);

  useEffect(() => {
    const names = [
      "Quantum Scalping",
      "Neural Momentum",
      "Smart Reversal",
      "Whale Tracker",
      "AI Breakout",
      "Institution Flow",
    ];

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

    const modes: (
      | "AGGRESSIVE"
      | "DEFENSIVE"
      | "BALANCED"
    )[] = [
      "AGGRESSIVE",
      "DEFENSIVE",
      "BALANCED",
    ];

    const generate =
      () => {
        const next: Strategy[] =
          Array.from({
            length: 6,
          }).map(() => ({
            name:
              names[
                Math.floor(
                  Math.random() *
                    names.length
                )
              ],

            market:
              markets[
                Math.floor(
                  Math.random() *
                    markets.length
                )
              ],

            confidence:
              Math.floor(
                70 +
                  Math.random() *
                    30
              ),

            profitFactor:
              Number(
                (
                  1 +
                  Math.random() *
                    4
                ).toFixed(2)
              ),

            drawdown:
              Number(
                (
                  Math.random() *
                  12
                ).toFixed(2)
              ),

            mode:
              modes[
                Math.floor(
                  Math.random() *
                    modes.length
                )
              ],
          }));

        setStrategies(
          next
        );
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
          w-[320px]
          h-[320px]
          rounded-full
          bg-pink-500/10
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
            ADAPTIVE AI STRATEGY
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            SELF EVOLVING
            MARKET RESPONSE SYSTEM
          </div>
        </div>

        <div
          className="
            px-5
            py-3
            rounded-2xl
            bg-pink-500
            text-white
            font-black
          "
        >
          AI LEARNING LIVE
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
          xl:grid-cols-3
          gap-5
        "
      >
        {strategies.map(
          (
            item,
            index
          ) => (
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
                  items-start
                  justify-between
                "
              >
                <div>
                  <div
                    className="
                      text-2xl
                      font-black
                    "
                  >
                    {
                      item.name
                    }
                  </div>

                  <div
                    className="
                      text-zinc-500
                      mt-2
                    "
                  >
                    {
                      item.market
                    }
                  </div>
                </div>

                <div
                  className={`
                    px-3
                    py-1
                    rounded-xl
                    text-xs
                    font-black
                    ${
                      item.mode ===
                      "AGGRESSIVE"
                        ? "bg-red-500 text-white"
                        : item.mode ===
                            "DEFENSIVE"
                          ? "bg-green-500 text-black"
                          : "bg-yellow-500 text-black"
                    }
                  `}
                >
                  {
                    item.mode
                  }
                </div>
              </div>

              <div className="mt-6">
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
                    CONFIDENCE
                  </div>

                  <div
                    className="
                      font-black
                    "
                  >
                    {
                      item.confidence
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
                    className="
                      h-full
                      bg-pink-500
                    "
                    style={{
                      width: `${item.confidence}%`,
                    }}
                  />
                </div>
              </div>

              <div
                className="
                  mt-6
                  grid
                  grid-cols-2
                  gap-4
                "
              >
                <div
                  className="
                    rounded-2xl
                    bg-zinc-900
                    p-4
                  "
                >
                  <div
                    className="
                      text-zinc-500
                      text-sm
                    "
                  >
                    PROFIT FACTOR
                  </div>

                  <div
                    className="
                      text-2xl
                      font-black
                      text-green-400
                      mt-2
                    "
                  >
                    {
                      item.profitFactor
                    }
                    x
                  </div>
                </div>

                <div
                  className="
                    rounded-2xl
                    bg-zinc-900
                    p-4
                  "
                >
                  <div
                    className="
                      text-zinc-500
                      text-sm
                    "
                  >
                    DRAWDOWN
                  </div>

                  <div
                    className="
                      text-2xl
                      font-black
                      text-red-400
                      mt-2
                    "
                  >
                    {
                      item.drawdown
                    }
                    %
                  </div>
                </div>
              </div>
            </div>
          )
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
            STRATEGY ENGINE
          </div>

          <div
            className="
              text-2xl
              font-black
              mt-2
            "
          >
            SELF LEARNING ACTIVE
          </div>
        </div>

        <button
          className="
            px-8
            py-4
            rounded-2xl
            bg-pink-500
            text-white
            font-black
            hover:scale-105
            transition-all
          "
        >
          OPEN STRATEGY MATRIX
        </button>
      </div>
    </div>
  );
}