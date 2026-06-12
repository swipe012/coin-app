"use client";

type Props = {
  coins: any[];
};

export default function MarketHeatmap({
  coins,
}: Props) {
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
          right-[-140px]
          w-[320px]
          h-[320px]
          rounded-full
          bg-purple-500/10
          blur-3xl
        "
      />

      {/* top */}

      <div
        className="
          relative
          z-10
          flex
          justify-between
          items-center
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
            MARKET HEATMAP
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            LIVE MARKET FLOW
          </div>
        </div>

        <div
          className="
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
          LIVE
        </div>
      </div>

      {/* heatmap */}

      <div
        className="
          relative
          z-10
          grid
          grid-cols-2
          md:grid-cols-4
          gap-4
        "
      >
        {coins.map(
          (
            coin,
            index
          ) => {
            const isUp =
              coin.change >=
              0;

            const strength =
              Math.min(
                Math.abs(
                  coin.change
                ) * 10,
                100
              );

            return (
              <div
                key={index}
                className={`
                  relative
                  overflow-hidden
                  rounded-3xl
                  p-5
                  border
                  transition-all
                  duration-300
                  hover:scale-[1.03]
                  ${
                    isUp
                      ? "bg-green-500/10 border-green-500/20"
                      : "bg-red-500/10 border-red-500/20"
                  }
                `}
              >
                {/* bg */}

                <div
                  className={`
                    absolute
                    inset-0
                    opacity-20
                    ${
                      isUp
                        ? "bg-green-400"
                        : "bg-red-400"
                    }
                  `}
                  style={{
                    opacity:
                      strength /
                      100,
                  }}
                />

                {/* content */}

                <div
                  className="
                    relative
                    z-10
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
                        text-2xl
                        font-black
                      "
                    >
                      {coin.market.replace(
                        "KRW-",
                        ""
                      )}
                    </div>

                    <div
                      className={`
                        w-3
                        h-3
                        rounded-full
                        animate-pulse
                        ${
                          isUp
                            ? "bg-green-400"
                            : "bg-red-400"
                        }
                      `}
                    />
                  </div>

                  <div
                    className="
                      text-zinc-500
                      text-xs
                      mt-1
                    "
                  >
                    AI SCORE
                    {" "}
                    {coin.score}
                  </div>

                  <div
                    className="
                      mt-5
                      text-3xl
                      font-black
                    "
                  >
                    ₩
                    {Number(
                      coin.price
                    ).toLocaleString()}
                  </div>

                  <div
                    className={`
                      mt-3
                      text-xl
                      font-black
                      animate-pulse
                      ${
                        isUp
                          ? "text-green-400"
                          : "text-red-400"
                      }
                    `}
                  >
                    {isUp
                      ? "▲"
                      : "▼"}

                    {Math.abs(
                      coin.change
                    ).toFixed(2)}
                    %
                  </div>

                  {/* progress */}

                  <div
                    className="
                      mt-5
                      h-2
                      rounded-full
                      bg-black/30
                      overflow-hidden
                    "
                  >
                    <div
                      className={`
                        h-full
                        rounded-full
                        ${
                          isUp
                            ? "bg-green-400"
                            : "bg-red-400"
                        }
                      `}
                      style={{
                        width: `${strength}%`,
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