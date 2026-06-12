"use client";

type Props = {
  coins: any[];
};

export default function LiveTradeFeed({
  coins,
}: Props) {
  const trades =
    coins.flatMap(
      (coin) => {
        return Array.from({
          length: 3,
        }).map(() => {
          const buy =
            Math.random() >
            0.5;

          return {
            market:
              coin.market.replace(
                "KRW-",
                ""
              ),

            side: buy
              ? "BUY"
              : "SELL",

            price:
              Number(
                coin.price
              ).toLocaleString(),

            size:
              (
                Math.random() *
                15
              ).toFixed(2),

            time:
              new Date().toLocaleTimeString(),
          };
        });
      }
    );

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
          bottom-[-140px]
          left-[-140px]
          w-[320px]
          h-[320px]
          rounded-full
          bg-orange-500/10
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
            LIVE TRADES
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            REALTIME EXECUTION FLOW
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
              bg-green-400
              animate-pulse
            "
          />

          LIVE
        </div>
      </div>

      {/* feed */}

      <div
        className="
          relative
          z-10
          h-[520px]
          overflow-hidden
        "
      >
        <div
          className="
            absolute
            inset-0
            animate-[scroll_20s_linear_infinite]
            space-y-3
          "
        >
          {[...trades, ...trades].map(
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
                  className="
                    rounded-2xl
                    border
                    border-zinc-800
                    bg-black/30
                    px-5
                    py-4
                    flex
                    items-center
                    justify-between
                    hover:bg-black/50
                    transition-all
                  "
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
                      {
                        trade.price
                      }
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
                        trade.size
                      }
                    </div>
                  </div>
                </div>
              );
            }
          )}
        </div>
      </div>

      {/* style */}

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateY(
              0
            );
          }

          100% {
            transform: translateY(
              -50%
            );
          }
        }
      `}</style>
    </div>
  );
}