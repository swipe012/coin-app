"use client";

import {
  useEffect,
  useState,
} from "react";

type Institution = {
  name: string;
  coin: string;
  side: string;
  amount: string;
  confidence: number;
};

export default function AIInstitutionTracker() {
  const [
    data,
    setData,
  ] = useState<
    Institution[]
  >([]);

  useEffect(() => {
    const institutions =
      [
        "BLACKROCK",
        "JPMORGAN",
        "CITADEL",
        "BINANCE",
        "WINTERMUTE",
        "GRAYSCALE",
      ];

    const coins = [
      "BTC",
      "ETH",
      "SOL",
      "XRP",
      "DOGE",
      "SEI",
      "PEPE",
    ];

    const sides = [
      "ACCUMULATING",
      "SELLING",
      "LONG BUILD",
      "SHORT BUILD",
    ];

    const generate =
      () => {
        const result =
          Array.from({
            length: 6,
          }).map(() => ({
            name:
              institutions[
                Math.floor(
                  Math.random() *
                    institutions.length
                )
              ],

            coin:
              coins[
                Math.floor(
                  Math.random() *
                    coins.length
                )
              ],

            side:
              sides[
                Math.floor(
                  Math.random() *
                    sides.length
                )
              ],

            amount: `$${(
              5 +
              Math.random() * 80
            ).toFixed(1)}M`,

            confidence:
              Math.floor(
                50 +
                  Math.random() *
                    50
              ),
          }));

        setData(result);
      };

    generate();

    const interval =
      setInterval(
        generate,
        2400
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
          bottom-[-150px]
          right-[-150px]
          w-[320px]
          h-[320px]
          rounded-full
          bg-emerald-500/10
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
            INSTITUTION TRACKER
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            SMART MONEY FLOW
            ANALYSIS
          </div>
        </div>

        <div
          className="
            px-5
            py-3
            rounded-2xl
            bg-emerald-500
            text-black
            font-black
          "
        >
          LIVE FLOW
        </div>
      </div>

      {/* cards */}

      <div
        className="
          relative
          z-10
          grid
          grid-cols-1
          xl:grid-cols-2
          gap-5
        "
      >
        {data.map(
          (
            item,
            index
          ) => {
            const bullish =
              item.side.includes(
                "LONG"
              ) ||
              item.side.includes(
                "ACCUMULATING"
              );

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
                    gap-4
                    flex-wrap
                  "
                >
                  <div>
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

                    <div
                      className="
                        text-zinc-500
                        mt-1
                      "
                    >
                      {
                        item.coin
                      }
                    </div>
                  </div>

                  <div
                    className={`
                      text-xl
                      font-black
                      ${
                        bullish
                          ? "text-green-400"
                          : "text-red-400"
                      }
                    `}
                  >
                    {item.side}
                  </div>
                </div>

                {/* amount */}

                <div
                  className="
                    mt-5
                    flex
                    items-center
                    justify-between
                  "
                >
                  <div>
                    <div
                      className="
                        text-zinc-500
                        text-sm
                      "
                    >
                      POSITION SIZE
                    </div>

                    <div
                      className="
                        text-3xl
                        font-black
                        mt-2
                      "
                    >
                      {
                        item.amount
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
                        text-zinc-500
                        text-sm
                      "
                    >
                      CONFIDENCE
                    </div>

                    <div
                      className="
                        text-3xl
                        font-black
                        mt-2
                      "
                    >
                      {
                        item.confidence
                      }
                      %
                    </div>
                  </div>
                </div>

                {/* bar */}

                <div className="mt-5">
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
                          bullish
                            ? "bg-green-500"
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
            AI DETECTION STATUS
          </div>

          <div
            className="
              text-2xl
              font-black
              mt-2
            "
          >
            WHALE MOVEMENT ANALYZED
          </div>
        </div>

        <button
          className="
            px-8
            py-4
            rounded-2xl
            bg-emerald-500
            text-black
            font-black
            hover:scale-105
            transition-all
          "
        >
          OPEN FLOW MAP
        </button>
      </div>
    </div>
  );
}