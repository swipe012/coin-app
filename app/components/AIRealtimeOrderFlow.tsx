"use client";

import {
  useEffect,
  useState,
} from "react";

type Flow = {
  market: string;
  bid: number;
  ask: number;
  delta: number;
  pressure: string;
};

export default function AIRealtimeOrderFlow() {
  const [flows, setFlows] =
    useState<Flow[]>(
      []
    );

  useEffect(() => {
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

    const generate =
      () => {
        const data =
          Array.from({
            length: 8,
          }).map(() => {
            const bid =
              Math.floor(
                100 +
                  Math.random() *
                    900
              );

            const ask =
              Math.floor(
                100 +
                  Math.random() *
                    900
              );

            const delta =
              bid - ask;

            return {
              market:
                markets[
                  Math.floor(
                    Math.random() *
                      markets.length
                  )
                ],

              bid,

              ask,

              delta,

              pressure:
                delta > 150
                  ? "BUY DOMINANCE"
                  : delta < -150
                    ? "SELL DOMINANCE"
                    : "BALANCED",
            };
          });

        setFlows(data);
      };

    generate();

    const interval =
      setInterval(
        generate,
        1500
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
          top-[-120px]
          left-[-120px]
          w-[260px]
          h-[260px]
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
            ORDER FLOW
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            REALTIME LIQUIDITY
            PRESSURE ANALYSIS
          </div>
        </div>

        <div
          className="
            px-5
            py-3
            rounded-2xl
            bg-cyan-500
            text-black
            font-black
          "
        >
          LIVE FLOW
        </div>
      </div>

      {/* list */}

      <div
        className="
          relative
          z-10
          space-y-4
        "
      >
        {flows.map(
          (
            item,
            index
          ) => {
            const bullish =
              item.delta > 0;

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
                        item.market
                      }
                    </div>

                    <div
                      className="
                        text-zinc-500
                        mt-1
                      "
                    >
                      {
                        item.pressure
                      }
                    </div>
                  </div>

                  <div
                    className={`
                      text-2xl
                      font-black
                      ${
                        bullish
                          ? "text-green-400"
                          : "text-red-400"
                      }
                    `}
                  >
                    Δ{" "}
                    {item.delta}
                  </div>
                </div>

                {/* bars */}

                <div
                  className="
                    grid
                    grid-cols-2
                    gap-4
                    mt-5
                  "
                >
                  {/* bid */}

                  <div>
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
                          text-green-400
                          font-bold
                        "
                      >
                        BID
                      </div>

                      <div
                        className="
                          font-black
                        "
                      >
                        {
                          item.bid
                        }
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
                          bg-green-500
                        "
                        style={{
                          width: `${Math.min(
                            item.bid /
                              10,
                            100
                          )}%`,
                        }}
                      />
                    </div>
                  </div>

                  {/* ask */}

                  <div>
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
                          text-red-400
                          font-bold
                        "
                      >
                        ASK
                      </div>

                      <div
                        className="
                          font-black
                        "
                      >
                        {
                          item.ask
                        }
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
                          bg-red-500
                        "
                        style={{
                          width: `${Math.min(
                            item.ask /
                              10,
                            100
                          )}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          }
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
            FLOW STATUS
          </div>

          <div
            className="
              text-2xl
              font-black
              mt-2
            "
          >
            LIQUIDITY TRACKING ACTIVE
          </div>
        </div>

        <button
          className="
            px-8
            py-4
            rounded-2xl
            bg-cyan-500
            text-black
            font-black
            hover:scale-105
            transition-all
          "
        >
          OPEN DEPTH MAP
        </button>
      </div>
    </div>
  );
}