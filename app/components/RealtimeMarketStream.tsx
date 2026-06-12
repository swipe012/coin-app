"use client";

import {
  useEffect,
  useState,
} from "react";

export default function RealtimeMarketStream() {
  const [events, setEvents] =
    useState<any[]>([]);

  useEffect(() => {
    const coins = [
      "BTC",
      "ETH",
      "XRP",
      "SOL",
      "DOGE",
      "SEI",
      "PEPE",
      "ONDO",
    ];

    const actions = [
      "Breakout detected",
      "Whale entry",
      "Momentum spike",
      "Volume explosion",
      "AI entry signal",
      "Liquidity sweep",
      "Short squeeze",
      "Trend reversal",
    ];

    const generate =
      () => ({
        coin:
          coins[
            Math.floor(
              Math.random() *
                coins.length
            )
          ],

        action:
          actions[
            Math.floor(
              Math.random() *
                actions.length
            )
          ],

        strength:
          Math.floor(
            70 +
              Math.random() *
                30
          ),

        bullish:
          Math.random() >
          0.4,

        time:
          new Date().toLocaleTimeString(),
      });

    setEvents(
      Array.from({
        length: 10,
      }).map(generate)
    );

    const interval =
      setInterval(() => {
        setEvents(
          (prev) => {
            const next = [
              generate(),
              ...prev,
            ];

            return next.slice(
              0,
              10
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
          left-[-100px]
          top-[-100px]
          w-[240px]
          h-[240px]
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
            MARKET STREAM
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            LIVE AI EVENT FLOW
          </div>
        </div>

        <div
          className="
            flex
            items-center
            gap-2
            px-5
            py-3
            rounded-2xl
            bg-cyan-500
            text-black
            font-black
          "
        >
          <div
            className="
              w-2
              h-2
              rounded-full
              bg-black
              animate-pulse
            "
          />

          LIVE
        </div>
      </div>

      {/* events */}

      <div
        className="
          relative
          z-10
          space-y-3
        "
      >
        {events.map(
          (
            event,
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
                transition-all
                duration-300
              "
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
                        event.bullish
                          ? "bg-green-400"
                          : "bg-red-400"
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
                        event.coin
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
                        event.time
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
                    className="
                      text-lg
                      font-bold
                    "
                  >
                    {
                      event.action
                    }
                  </div>

                  <div
                    className="
                      text-zinc-500
                      text-sm
                      mt-1
                    "
                  >
                    AI DETECTED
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
                        event.bullish
                          ? "text-green-400"
                          : "text-red-400"
                      }
                    `}
                  >
                    {
                      event.strength
                    }
                    %
                  </div>

                  <div
                    className="
                      text-zinc-500
                      text-sm
                      mt-1
                    "
                  >
                    STRENGTH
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