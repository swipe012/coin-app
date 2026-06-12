"use client";

import {
  useEffect,
  useState,
} from "react";

type Decision = {
  coin: string;
  action: string;
  confidence: number;
  reason: string;
};

export default function AIRealtimeDecisionPanel() {
  const [
    decisions,
    setDecisions,
  ] = useState<
    Decision[]
  >([]);

  useEffect(() => {
    const coins = [
      "BTC",
      "ETH",
      "XRP",
      "SOL",
      "DOGE",
      "SEI",
      "ONDO",
      "PEPE",
    ];

    const actions = [
      "LONG ENTRY",
      "SHORT ENTRY",
      "TAKE PROFIT",
      "STOP LOSS",
      "WATCH",
    ];

    const reasons = [
      "RSI RECOVERY",
      "MACD CROSS",
      "WHALE BUYING",
      "BREAKOUT",
      "VOLUME SPIKE",
      "AI TREND MATCH",
      "LIQUIDITY SWEEP",
    ];

    const generate =
      () => {
        const data =
          Array.from({
            length: 6,
          }).map(() => ({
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

            confidence:
              Math.floor(
                55 +
                  Math.random() *
                    45
              ),

            reason:
              reasons[
                Math.floor(
                  Math.random() *
                    reasons.length
                )
              ],
          }));

        setDecisions(data);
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
          top-[-100px]
          right-[-100px]
          w-[240px]
          h-[240px]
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
            AI DECISION ENGINE
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            REALTIME AI
            EXECUTION SIGNALS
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
          LIVE
        </div>
      </div>

      {/* decisions */}

      <div
        className="
          relative
          z-10
          space-y-4
        "
      >
        {decisions.map(
          (
            item,
            index
          ) => {
            const color =
              item.action.includes(
                "LONG"
              )
                ? "text-green-400"
                : item.action.includes(
                      "SHORT"
                    )
                  ? "text-red-400"
                  : item.action.includes(
                        "TAKE"
                      )
                    ? "text-cyan-400"
                    : "text-yellow-400";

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
                        item.reason
                      }
                    </div>
                  </div>

                  <div
                    className={`
                      text-2xl
                      font-black
                      ${color}
                    `}
                  >
                    {
                      item.action
                    }
                  </div>
                </div>

                {/* confidence */}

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
                      AI CONFIDENCE
                    </div>

                    <div
                      className="
                        font-black
                        text-white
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
                      className={`
                        h-full
                        ${
                          item.confidence >=
                          80
                            ? "bg-green-500"
                            : item.confidence >=
                                65
                              ? "bg-yellow-400"
                              : "bg-red-500"
                        }
                      `}
                      style={{
                        width: `${item.confidence}%`,
                      }}
                    />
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