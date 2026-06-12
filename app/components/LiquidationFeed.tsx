"use client";

import {
  useEffect,
  useState,
} from "react";

export default function LiquidationFeed() {
  const [feeds, setFeeds] =
    useState<any[]>([]);

  useEffect(() => {
    const coins = [
      "BTC",
      "ETH",
      "SOL",
      "DOGE",
      "XRP",
      "SEI",
      "PEPE",
      "ONDO",
    ];

    const generate =
      () => {
        const long =
          Math.random() >
          0.5;

        return {
          coin:
            coins[
              Math.floor(
                Math.random() *
                  coins.length
              )
            ],

          side: long
            ? "LONG"
            : "SHORT",

          amount:
            (
              Math.random() *
              12
            ).toFixed(2),

          price:
            Math.floor(
              Math.random() *
                100000000
            ),

          time:
            new Date().toLocaleTimeString(),
        };
      };

    setFeeds(
      Array.from({
        length: 12,
      }).map(generate)
    );

    const interval =
      setInterval(() => {
        setFeeds(
          (prev) => {
            const next = [
              generate(),
              ...prev,
            ];

            return next.slice(
              0,
              12
            );
          }
        );
      }, 1200);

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
          top-[-120px]
          w-[260px]
          h-[260px]
          rounded-full
          bg-red-500/10
          blur-3xl
        "
      />

      {/* title */}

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
            LIQUIDATION FEED
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            REALTIME FORCED CLOSE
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

      {/* list */}

      <div
        className="
          relative
          z-10
          space-y-3
          max-h-[600px]
          overflow-y-auto
        "
      >
        {feeds.map(
          (
            item,
            index
          ) => {
            const long =
              item.side ===
              "LONG";

            return (
              <div
                key={index}
                className={`
                  rounded-3xl
                  border
                  p-5
                  ${
                    long
                      ? "border-red-500/30 bg-red-500/10"
                      : "border-green-500/30 bg-green-500/10"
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
                  {/* left */}

                  <div
                    className="
                      flex
                      items-center
                      gap-4
                    "
                  >
                    <div
                      className={`
                        w-3
                        h-3
                        rounded-full
                        animate-pulse
                        ${
                          long
                            ? "bg-red-400"
                            : "bg-green-400"
                        }
                      `}
                    />

                    <div>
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

                      <div
                        className="
                          text-zinc-500
                          text-sm
                          mt-1
                        "
                      >
                        {
                          item.time
                        }
                      </div>
                    </div>
                  </div>

                  {/* center */}

                  <div
                    className="
                      text-center
                    "
                  >
                    <div
                      className={`
                        text-2xl
                        font-black
                        ${
                          long
                            ? "text-red-400"
                            : "text-green-400"
                        }
                      `}
                    >
                      {
                        item.side
                      }
                    </div>

                    <div
                      className="
                        text-zinc-500
                        text-sm
                        mt-1
                      "
                    >
                      LIQUIDATED
                    </div>
                  </div>

                  {/* right */}

                  <div
                    className="
                      text-right
                    "
                  >
                    <div
                      className="
                        text-2xl
                        font-black
                      "
                    >
                      $
                      {
                        item.amount
                      }
                      M
                    </div>

                    <div
                      className="
                        text-zinc-500
                        text-sm
                        mt-1
                      "
                    >
                      ₩
                      {item.price.toLocaleString()}
                    </div>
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