"use client";

import {
  useEffect,
  useState,
} from "react";

export default function AIInsightPanel() {
  const [insights, setInsights] =
    useState<any[]>([]);

  useEffect(() => {
    const comments = [
      "Whale accumulation detected",
      "Momentum breakout forming",
      "Liquidity sweep completed",
      "High-frequency buy pressure",
      "AI trend reversal signal",
      "Volume expansion detected",
      "Smart money inflow active",
      "Breakout confirmation zone",
    ];

    const coins = [
      "BTC",
      "ETH",
      "XRP",
      "SOL",
      "DOGE",
      "SEI",
      "PEPE",
    ];

    const generate =
      () => {
        const data =
          Array.from({
            length: 8,
          }).map(() => ({
            coin:
              coins[
                Math.floor(
                  Math.random() *
                    coins.length
                )
              ],

            text:
              comments[
                Math.floor(
                  Math.random() *
                    comments.length
                )
              ],

            confidence:
              Math.floor(
                70 +
                  Math.random() *
                    29
              ),

            bullish:
              Math.random() >
              0.35,
          }));

        setInsights(data);
      };

    generate();

    const interval =
      setInterval(
        generate,
        3500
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
          bg-purple-500/10
          blur-3xl
        "
      />

      {/* top */}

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
            AI INSIGHT
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            MACHINE LEARNING
            ANALYSIS
          </div>
        </div>

        <div
          className="
            px-5
            py-3
            rounded-2xl
            bg-purple-500
            text-black
            font-black
          "
        >
          NEURAL CORE
        </div>
      </div>

      {/* list */}

      <div
        className="
          relative
          z-10
          space-y-3
        "
      >
        {insights.map(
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
                bg-black/30
                p-5
              "
            >
              <div
                className="
                  flex
                  items-center
                  justify-between
                  mb-3
                "
              >
                <div
                  className="
                    flex
                    items-center
                    gap-3
                  "
                >
                  <div
                    className={`
                      w-3
                      h-3
                      rounded-full
                      animate-pulse
                      ${
                        item.bullish
                          ? "bg-green-400"
                          : "bg-red-400"
                      }
                    `}
                  />

                  <div
                    className="
                      text-2xl
                      font-black
                    "
                  >
                    {
                      item.coin
                    }
                  </div>
                </div>

                <div
                  className={`
                    px-4
                    py-2
                    rounded-2xl
                    text-sm
                    font-black
                    ${
                      item.bullish
                        ? "bg-green-500 text-black"
                        : "bg-red-500 text-white"
                    }
                  `}
                >
                  {item.bullish
                    ? "BULLISH"
                    : "BEARISH"}
                </div>
              </div>

              <div
                className="
                  text-zinc-300
                  text-lg
                  font-semibold
                "
              >
                {item.text}
              </div>

              <div
                className="
                  mt-4
                "
              >
                <div
                  className="
                    flex
                    items-center
                    justify-between
                    text-sm
                    text-zinc-500
                    mb-2
                  "
                >
                  <span>
                    AI Confidence
                  </span>

                  <span
                    className="
                      text-white
                      font-black
                    "
                  >
                    {
                      item.confidence
                    }
                    %
                  </span>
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
                      rounded-full
                      ${
                        item.bullish
                          ? "bg-green-400"
                          : "bg-red-400"
                      }
                    `}
                    style={{
                      width: `${item.confidence}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}