"use client";

import {
  useEffect,
  useState,
} from "react";

export default function RealtimeNewsPanel() {
  const [news, setNews] =
    useState<any[]>([]);

  useEffect(() => {
    const titles = [
      "BTC ETF Inflow Surge",
      "Whale Wallet Massive Buy",
      "Fed Rate Pause Expected",
      "ETH Gas Fee Drops",
      "AI Tokens Strong Rally",
      "Binance Futures Volume Spike",
      "SOL Ecosystem Expansion",
      "Market Fear Decreasing",
      "USDT Dominance Falling",
      "Large Short Liquidation",
    ];

    const generate =
      () =>
        titles.map(
          (title) => ({
            title,

            bullish:
              Math.random() >
              0.4,

            impact:
              Math.floor(
                50 +
                  Math.random() *
                    50
              ),

            time:
              `${Math.floor(
                Math.random() *
                  59
              )}s ago`,
          })
        );

    setNews(
      generate()
    );

    const interval =
      setInterval(() => {
        setNews(
          generate()
        );
      }, 2500);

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
          left-[-120px]
          bottom-[-120px]
          w-[260px]
          h-[260px]
          rounded-full
          bg-orange-500/10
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
            AI NEWS FLOW
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            MARKET SENTIMENT ENGINE
          </div>
        </div>

        <div
          className="
            px-5
            py-3
            rounded-2xl
            bg-orange-500
            text-white
            font-black
          "
        >
          LIVE NEWS
        </div>
      </div>

      {/* list */}

      <div
        className="
          relative
          z-10
          space-y-4
          max-h-[540px]
          overflow-y-auto
        "
      >
        {news.map(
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
                ${
                  item.bullish
                    ? "border-green-500/20 bg-green-500/10"
                    : "border-red-500/20 bg-red-500/10"
                }
              `}
            >
              <div
                className="
                  flex
                  items-center
                  justify-between
                  gap-4
                "
              >
                {/* left */}

                <div
                  className="
                    flex
                    items-center
                    gap-4
                    flex-1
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

                  <div>
                    <div
                      className="
                        text-xl
                        font-black
                      "
                    >
                      {
                        item.title
                      }
                    </div>

                    <div
                      className="
                        text-zinc-500
                        text-sm
                        mt-2
                      "
                    >
                      {
                        item.time
                      }
                    </div>
                  </div>
                </div>

                {/* right */}

                <div
                  className="
                    text-right
                  "
                >
                  <div
                    className={`
                      text-2xl
                      font-black
                      ${
                        item.bullish
                          ? "text-green-400"
                          : "text-red-400"
                      }
                    `}
                  >
                    {
                      item.impact
                    }
                  </div>

                  <div
                    className="
                      text-zinc-500
                      text-xs
                      mt-1
                    "
                  >
                    IMPACT
                  </div>
                </div>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}