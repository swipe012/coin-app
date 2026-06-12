"use client";

import {
  useEffect,
  useState,
} from "react";

type WhaleData = {
  coin: string;
  side: string;
  amount: string;
  danger: number;
};

export default function AIWhaleDefenseSystem() {
  const [
    whales,
    setWhales,
  ] = useState<
    WhaleData[]
  >([]);

  const [
    defenseMode,
    setDefenseMode,
  ] = useState(false);

  useEffect(() => {
    const coins = [
      "BTC",
      "ETH",
      "SOL",
      "XRP",
      "DOGE",
      "SEI",
      "PEPE",
      "ONDO",
    ];

    const sides = [
      "MEGA BUY",
      "MEGA SELL",
    ];

    const generate =
      () => {
        const data =
          Array.from({
            length: 5,
          }).map(() => {
            const side =
              sides[
                Math.floor(
                  Math.random() *
                    sides.length
                )
              ];

            const danger =
              Math.floor(
                20 +
                  Math.random() *
                    80
              );

            return {
              coin:
                coins[
                  Math.floor(
                    Math.random() *
                      coins.length
                  )
                ],

              side,

              amount: `$${(
                1 +
                Math.random() * 20
              ).toFixed(1)}M`,

              danger,
            };
          });

        setWhales(data);

        setDefenseMode(
          data.some(
            (x) =>
              x.danger >= 75
          )
        );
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
          top-[-120px]
          left-[-120px]
          w-[260px]
          h-[260px]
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
            WHALE DEFENSE AI
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            INSTITUTION TRACKING
            SYSTEM
          </div>
        </div>

        <div
          className={`
            px-5
            py-3
            rounded-2xl
            font-black
            ${
              defenseMode
                ? "bg-red-500 text-white"
                : "bg-green-500 text-black"
            }
          `}
        >
          {defenseMode
            ? "DEFENSE MODE"
            : "SAFE"}
        </div>
      </div>

      {/* whale list */}

      <div
        className="
          relative
          z-10
          space-y-4
        "
      >
        {whales.map(
          (
            item,
            index
          ) => {
            const sell =
              item.side.includes(
                "SELL"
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
                      Whale Order:
                      {" "}
                      {
                        item.amount
                      }
                    </div>
                  </div>

                  <div
                    className={`
                      text-2xl
                      font-black
                      ${
                        sell
                          ? "text-red-400"
                          : "text-green-400"
                      }
                    `}
                  >
                    {item.side}
                  </div>
                </div>

                {/* danger */}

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
                      MARKET IMPACT
                    </div>

                    <div
                      className="
                        font-black
                      "
                    >
                      {
                        item.danger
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
                          item.danger >=
                          75
                            ? "bg-red-500"
                            : item.danger >=
                                50
                              ? "bg-yellow-400"
                              : "bg-green-500"
                        }
                      `}
                      style={{
                        width: `${item.danger}%`,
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
            AI STATUS
          </div>

          <div
            className="
              text-2xl
              font-black
              mt-2
            "
          >
            {defenseMode
              ? "WHALE ATTACK DETECTED"
              : "NO LARGE THREATS"}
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
          ACTIVATE SHIELD
        </button>
      </div>
    </div>
  );
}