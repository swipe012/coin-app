"use client";

import {
  useEffect,
  useState,
} from "react";

export default function AIStrategyMatrix() {
  const [strategies, setStrategies] =
    useState<any[]>([]);

  useEffect(() => {
    const names = [
      "Momentum Hunter",
      "Scalp Predator",
      "Whale Tracker",
      "Breakout AI",
      "Liquidity Sniper",
      "Mean Reversion",
      "Trend Engine",
      "Smart Flow AI",
    ];

    const generate =
      () =>
        names.map(
          (name) => {
            const pnl =
              Number(
                (
                  Math.random() *
                    18 -
                  4
                ).toFixed(2)
              );

            return {
              name,

              pnl,

              trades:
                Math.floor(
                  50 +
                    Math.random() *
                      400
                ),

              accuracy:
                Math.floor(
                  55 +
                    Math.random() *
                      40
                ),

              active:
                Math.random() >
                0.25,
            };
          }
        );

    setStrategies(
      generate()
    );

    const interval =
      setInterval(() => {
        setStrategies(
          generate()
        );
      }, 2200);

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
            AI STRATEGY MATRIX
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            MULTI ENGINE ANALYSIS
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
          AI CORE
        </div>
      </div>

      {/* strategies */}

      <div
        className="
          relative
          z-10
          grid
          grid-cols-1
          xl:grid-cols-2
          gap-4
        "
      >
        {strategies.map(
          (
            item,
            index
          ) => {
            const positive =
              item.pnl >= 0;

            return (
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

                  <div>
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
                            item.active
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
                          item.name
                        }
                      </div>
                    </div>

                    <div
                      className="
                        text-zinc-500
                        text-sm
                        mt-3
                      "
                    >
                      {
                        item.trades
                      }
                      {" "}
                      TRADES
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
                        text-3xl
                        font-black
                        ${
                          positive
                            ? "text-green-400"
                            : "text-red-400"
                        }
                      `}
                    >
                      {positive
                        ? "+"
                        : ""}
                      {
                        item.pnl
                      }
                      %
                    </div>

                    <div
                      className="
                        text-zinc-500
                        text-sm
                        mt-2
                      "
                    >
                      ACC
                      {" "}
                      {
                        item.accuracy
                      }
                      %
                    </div>
                  </div>
                </div>

                {/* bar */}

                <div
                  className="
                    mt-5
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
                        positive
                          ? "bg-green-400"
                          : "bg-red-400"
                      }
                    `}
                    style={{
                      width: `${item.accuracy}%`,
                    }}
                  />
                </div>
              </div>
            );
          }
        )}
      </div>
    </div>
  );
}