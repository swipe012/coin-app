"use client";

import {
  useEffect,
  useState,
} from "react";

type Signal = {
  coin: string;
  signal: string;
  confidence: number;
  score: number;
};

export default function AISignalScanner() {
  const [signals, setSignals] =
    useState<Signal[]>([]);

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
      "SUI",
      "APT",
    ];

    const types = [
      "LONG",
      "SHORT",
      "BREAKOUT",
      "REVERSAL",
      "MOMENTUM",
    ];

    const update = () => {
      const next =
        coins
          .map((coin) => ({
            coin,

            signal:
              types[
                Math.floor(
                  Math.random() *
                    types.length
                )
              ],

            confidence:
              Math.floor(
                70 +
                  Math.random() *
                    29
              ),

            score:
              Math.floor(
                50 +
                  Math.random() *
                    50
              ),
          }))
          .sort(
            (a, b) =>
              b.confidence -
              a.confidence
          );

      setSignals(next);
    };

    update();

    const interval =
      setInterval(
        update,
        2000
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
          right-[-120px]
          top-[-120px]
          w-[260px]
          h-[260px]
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
            AI SIGNAL SCANNER
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            LIVE MARKET DETECTION ENGINE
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
          LIVE SCAN
        </div>
      </div>

      {/* table */}

      <div
        className="
          relative
          z-10
          space-y-4
        "
      >
        {signals.map(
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
                  items-center
                  justify-between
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
                      item.coin
                    }
                  </div>

                  <div
                    className="
                      text-zinc-500
                      mt-1
                    "
                  >
                    {
                      item.signal
                    }
                  </div>
                </div>

                <div
                  className="
                    text-right
                  "
                >
                  <div
                    className="
                      text-3xl
                      font-black
                    "
                  >
                    {
                      item.confidence
                    }
                    %
                  </div>

                  <div
                    className="
                      text-zinc-500
                    "
                  >
                    AI CONFIDENCE
                  </div>
                </div>
              </div>

              {/* bar */}

              <div
                className="
                  mt-5
                  h-4
                  rounded-full
                  bg-zinc-800
                  overflow-hidden
                "
              >
                <div
                  className="
                    h-full
                    rounded-full
                    bg-gradient-to-r
                    from-purple-400
                    to-pink-500
                  "
                  style={{
                    width: `${item.confidence}%`,
                  }}
                />
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}