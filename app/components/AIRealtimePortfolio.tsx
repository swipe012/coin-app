"use client";

import {
  useEffect,
  useState,
} from "react";

type Portfolio = {
  coin: string;
  allocation: number;
  pnl: number;
};

export default function AIRealtimePortfolio() {
  const [
    portfolio,
    setPortfolio,
  ] = useState<
    Portfolio[]
  >([]);

  const [
    totalProfit,
    setTotalProfit,
  ] = useState(0);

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

            allocation:
              Math.floor(
                5 +
                  Math.random() *
                    40
              ),

            pnl: Number(
              (
                Math.random() *
                  20 -
                5
              ).toFixed(2)
            ),
          }));

        setPortfolio(data);

        const total =
          data.reduce(
            (
              acc,
              cur
            ) =>
              acc + cur.pnl,
            0
          );

        setTotalProfit(
          Number(
            total.toFixed(2)
          )
        );
      };

    generate();

    const interval =
      setInterval(
        generate,
        3000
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
          w-[260px]
          h-[260px]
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
            AI PORTFOLIO
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            REALTIME ASSET
            ALLOCATION
          </div>
        </div>

        <div
          className={`
            px-5
            py-3
            rounded-2xl
            font-black
            ${
              totalProfit >= 0
                ? "bg-green-500 text-black"
                : "bg-red-500 text-white"
            }
          `}
        >
          {totalProfit >= 0
            ? "+"
            : ""}
          {totalProfit}%
        </div>
      </div>

      {/* assets */}

      <div
        className="
          relative
          z-10
          space-y-4
        "
      >
        {portfolio.map(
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
                    Allocation:
                    {" "}
                    {
                      item.allocation
                    }
                    %
                  </div>
                </div>

                <div
                  className={`
                    text-2xl
                    font-black
                    ${
                      item.pnl >=
                      0
                        ? "text-green-400"
                        : "text-red-400"
                    }
                  `}
                >
                  {item.pnl >= 0
                    ? "+"
                    : ""}
                  {item.pnl}%
                </div>
              </div>

              {/* allocation */}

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
                    className="
                      h-full
                      bg-blue-500
                    "
                    style={{
                      width: `${item.allocation}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          )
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
              AI IS REBALANCING
              PORTFOLIO LIVE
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
            REBALANCE NOW
          </button>
        </div>
      </div>
    </div>
  );
}