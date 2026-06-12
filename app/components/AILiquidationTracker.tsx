"use client";

import {
  useEffect,
  useState,
} from "react";

type Liquidation = {
  market: string;

  side:
    | "LONG"
    | "SHORT";

  amount: number;

  impact: number;
};

export default function AILiquidationTracker() {
  const [
    liquidations,
    setLiquidations,
  ] = useState<
    Liquidation[]
  >([]);

  useEffect(() => {
    const markets = [
      "BTC",
      "ETH",
      "SOL",
      "XRP",
      "DOGE",
      "SEI",
      "PEPE",
    ];

    const generate =
      () => {
        const data: Liquidation[] =
          Array.from({
            length: 7,
          }).map(() => {
            const side:
              | "LONG"
              | "SHORT" =
              Math.random() >
              0.5
                ? "LONG"
                : "SHORT";

            return {
              market:
                markets[
                  Math.floor(
                    Math.random() *
                      markets.length
                  )
                ],

              side,

              amount:
                Number(
                  (
                    0.5 +
                    Math.random() *
                      12
                  ).toFixed(2)
                ),

              impact:
                Math.floor(
                  40 +
                    Math.random() *
                      60
                ),
            };
          });

        setLiquidations(
          data
        );
      };

    generate();

    const interval =
      setInterval(
        generate,
        1800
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
          bottom-[-160px]
          left-[-160px]
          w-[340px]
          h-[340px]
          rounded-full
          bg-red-500/10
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
            LIQUIDATION MAP
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            FORCED POSITION
            DETECTION ENGINE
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
          LIVE WIPEOUT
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
        {liquidations.map(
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
                      className={`
                        mt-2
                        text-lg
                        font-black
                        ${
                          long
                            ? "text-red-400"
                            : "text-green-400"
                        }
                      `}
                    >
                      {long
                        ? "LONGS DESTROYED"
                        : "SHORTS DESTROYED"}
                    </div>
                  </div>

                  <div
                    className="
                      text-right
                    "
                  >
                    <div
                      className="
                        text-zinc-500
                        text-sm
                      "
                    >
                      LIQUIDATED
                    </div>

                    <div
                      className="
                        text-3xl
                        font-black
                        mt-2
                      "
                    >
                      $
                      {
                        item.amount
                      }
                      M
                    </div>
                  </div>
                </div>

                {/* impact */}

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
                        text-zinc-400
                        font-bold
                      "
                    >
                      MARKET IMPACT
                    </div>

                    <div
                      className="
                        font-black
                      "
                    >
                      {
                        item.impact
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
                          long
                            ? "bg-red-500"
                            : "bg-green-500"
                        }
                      `}
                      style={{
                        width: `${item.impact}%`,
                      }}
                    />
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
            ENGINE STATUS
          </div>

          <div
            className="
              text-2xl
              font-black
              mt-2
            "
          >
            CASCADE DETECTION ACTIVE
          </div>
        </div>

        <button
          className="
            px-8
            py-4
            rounded-2xl
            bg-red-500
            text-white
            font-black
            hover:scale-105
            transition-all
          "
        >
          OPEN HEATMAP
        </button>
      </div>
    </div>
  );
}