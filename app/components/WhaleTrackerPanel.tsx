"use client";

import {
  useEffect,
  useState,
} from "react";

export default function WhaleTrackerPanel() {
  const [whales, setWhales] =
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
      "WHALE BUY WALL",
      "LARGE MARKET BUY",
      "SHORT SQUEEZE",
      "LIQUIDITY SWEEP",
      "WHALE ACCUMULATION",
      "AI DETECTED ENTRY",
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

        amount:
          (
            Math.random() *
            100
          ).toFixed(1),

        price: Math.floor(
          Math.random() *
            100000000
        ),

        bullish:
          Math.random() >
          0.35,

        time:
          new Date().toLocaleTimeString(),
      });

    setWhales(
      Array.from({
        length: 10,
      }).map(generate)
    );

    const interval =
      setInterval(() => {
        setWhales(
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
      }, 1000);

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
            WHALE TRACKER
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            SMART MONEY FLOW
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
          LIVE DETECT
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
        {whales.map(
          (
            whale,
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
                        whale.bullish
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
                        whale.coin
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
                        whale.time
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
                      whale.action
                    }
                  </div>

                  <div
                    className="
                      text-zinc-500
                      text-sm
                      mt-1
                    "
                  >
                    ₩
                    {whale.price.toLocaleString()}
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
                      text-orange-400
                    "
                  >
                    {
                      whale.amount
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
                    VOLUME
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