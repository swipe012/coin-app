"use client";

import {
  useEffect,
  useState,
} from "react";

type Position = {
  market: string;

  side:
    | "LONG"
    | "SHORT";

  leverage: number;

  pnl: number;

  size: number;

  liquidation: number;
};

export default function AIPositionManager() {
  const [
    positions,
    setPositions,
  ] = useState<
    Position[]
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
      "ONDO",
    ];

    const generate =
      () => {
        const next: Position[] =
          Array.from({
            length: 8,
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

              leverage:
                Math.floor(
                  3 +
                    Math.random() *
                      17
                ),

              pnl:
                Number(
                  (
                    Math.random() *
                      30 -
                    8
                  ).toFixed(2)
                ),

              size:
                Number(
                  (
                    1000 +
                    Math.random() *
                      50000
                  ).toFixed(0)
                ),

              liquidation:
                Number(
                  (
                    5 +
                    Math.random() *
                      40
                  ).toFixed(1)
                ),
            };
          });

        setPositions(
          next
        );
      };

    generate();

    const interval =
      setInterval(
        generate,
        2200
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
          right-[-120px]
          w-[320px]
          h-[320px]
          rounded-full
          bg-blue-500/10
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
            POSITION MANAGER
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            REALTIME POSITION
            CONTROL SYSTEM
          </div>
        </div>

        <div
          className="
            px-5
            py-3
            rounded-2xl
            bg-blue-500
            text-white
            font-black
          "
        >
          LIVE POSITIONS
        </div>
      </div>

      {/* positions */}

      <div
        className="
          relative
          z-10
          grid
          grid-cols-1
          md:grid-cols-2
          xl:grid-cols-4
          gap-5
        "
      >
        {positions.map(
          (
            item,
            index
          ) => {
            const profit =
              item.pnl >=
              0;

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
                  "
                >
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
                      px-3
                      py-1
                      rounded-xl
                      text-xs
                      font-black
                      ${
                        item.side ===
                        "LONG"
                          ? "bg-green-500 text-black"
                          : "bg-red-500 text-white"
                      }
                    `}
                  >
                    {
                      item.side
                    }
                  </div>
                </div>

                <div className="mt-5">
                  <div
                    className="
                      text-zinc-500
                      text-sm
                    "
                  >
                    LEVERAGE
                  </div>

                  <div
                    className="
                      text-3xl
                      font-black
                      mt-2
                    "
                  >
                    x
                    {
                      item.leverage
                    }
                  </div>
                </div>

                <div className="mt-5">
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
                      text-2xl
                      font-black
                      mt-2
                    "
                  >
                    $
                    {item.size.toLocaleString()}
                  </div>
                </div>

                <div className="mt-5">
                  <div
                    className="
                      flex
                      items-center
                      justify-between
                    "
                  >
                    <div
                      className="
                        text-zinc-400
                        font-bold
                      "
                    >
                      PNL
                    </div>

                    <div
                      className={`
                        text-2xl
                        font-black
                        ${
                          profit
                            ? "text-green-400"
                            : "text-red-400"
                        }
                      `}
                    >
                      {profit
                        ? "+"
                        : ""}
                      {
                        item.pnl
                      }
                      %
                    </div>
                  </div>
                </div>

                {/* liquidation */}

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
                      LIQUIDATION RISK
                    </div>

                    <div
                      className="
                        font-black
                      "
                    >
                      {
                        item.liquidation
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
                          item.liquidation >
                          25
                            ? "bg-red-500"
                            : item.liquidation >
                                15
                              ? "bg-yellow-500"
                              : "bg-green-500"
                        }
                      `}
                      style={{
                        width: `${item.liquidation}%`,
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
            POSITION ENGINE
          </div>

          <div
            className="
              text-2xl
              font-black
              mt-2
            "
          >
            AUTO RISK ADJUST ACTIVE
          </div>
        </div>

        <button
          className="
            px-8
            py-4
            rounded-2xl
            bg-blue-500
            text-white
            font-black
            hover:scale-105
            transition-all
          "
        >
          OPEN POSITION CENTER
        </button>
      </div>
    </div>
  );
}