"use client";

import {
  useEffect,
  useState,
} from "react";

export default function RealtimeTradeTape() {
  const [trades, setTrades] =
    useState<any[]>([]);

  useEffect(() => {
    const markets = [
      "BTC",
      "ETH",
      "XRP",
      "SOL",
      "DOGE",
      "SEI",
      "PEPE",
    ];

    const generateTrade =
      () => {
        const market =
          markets[
            Math.floor(
              Math.random() *
                markets.length
            )
          ];

        const side =
          Math.random() >
          0.5
            ? "BUY"
            : "SELL";

        return {
          market,

          side,

          price: (
            Math.random() *
              100000000 +
            1000
          ).toFixed(0),

          amount: (
            Math.random() *
              12 +
            0.1
          ).toFixed(2),

          time:
            new Date().toLocaleTimeString(),
        };
      };

    setTrades(
      Array.from({
        length: 14,
      }).map(generateTrade)
    );

    const interval =
      setInterval(() => {
        setTrades(
          (prev) => {
            const next = [
              generateTrade(),
              ...prev,
            ];

            return next.slice(
              0,
              14
            );
          }
        );
      }, 700);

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
          bg-cyan-500/10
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
            TRADE TAPE
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            LIVE EXECUTION FLOW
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
            bg-zinc-800
            border
            border-zinc-700
            text-sm
            font-black
          "
        >
          <div
            className="
              w-2
              h-2
              rounded-full
              bg-cyan-400
              animate-pulse
            "
          />

          REALTIME
        </div>
      </div>

      {/* trades */}

      <div
        className="
          relative
          z-10
          space-y-3
          max-h-[520px]
          overflow-hidden
        "
      >
        {trades.map(
          (
            trade,
            index
          ) => {
            const buy =
              trade.side ===
              "BUY";

            return (
              <div
                key={index}
                className={`
                  rounded-3xl
                  border
                  p-4
                  flex
                  items-center
                  justify-between
                  transition-all
                  duration-300
                  ${
                    buy
                      ? "border-green-500/20 bg-green-500/5"
                      : "border-red-500/20 bg-red-500/5"
                  }
                `}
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
                        buy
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
                        trade.market
                      }
                    </div>

                    <div
                      className="
                        text-zinc-500
                        text-xs
                        mt-1
                      "
                    >
                      {
                        trade.time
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
                      text-lg
                      font-black
                      ${
                        buy
                          ? "text-green-400"
                          : "text-red-400"
                      }
                    `}
                  >
                    {
                      trade.side
                    }
                  </div>

                  <div
                    className="
                      text-zinc-500
                      text-xs
                      mt-1
                    "
                  >
                    EXECUTED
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
                      text-lg
                      font-black
                    "
                  >
                    ₩
                    {Number(
                      trade.price
                    ).toLocaleString()}
                  </div>

                  <div
                    className="
                      text-zinc-500
                      text-xs
                      mt-1
                    "
                  >
                    SIZE
                    {" "}
                    {
                      trade.amount
                    }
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