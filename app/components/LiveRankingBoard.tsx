"use client";

type Props = {
  coins: any[];
};

export default function LiveRankingBoard({
  coins,
}: Props) {
  const sorted =
    [...coins].sort(
      (a, b) =>
        b.change - a.change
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
          right-[-120px]
          top-[-120px]
          w-[260px]
          h-[260px]
          rounded-full
          bg-yellow-500/10
          blur-3xl
        "
      />

      {/* top */}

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
            LIVE RANKING
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            REALTIME MARKET MOVEMENT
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
          TOP MOVERS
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
        {sorted.map(
          (
            coin,
            index
          ) => {
            const up =
              coin.change >=
              0;

            return (
              <div
                key={index}
                className="
                  rounded-3xl
                  border
                  border-zinc-800
                  bg-black/30
                  p-5
                  transition-all
                  duration-300
                  hover:scale-[1.01]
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

                  <div
                    className="
                      flex
                      items-center
                      gap-5
                    "
                  >
                    {/* rank */}

                    <div
                      className={`
                        w-14
                        h-14
                        rounded-2xl
                        flex
                        items-center
                        justify-center
                        text-2xl
                        font-black
                        ${
                          index === 0
                            ? "bg-yellow-500 text-black"
                            : index === 1
                              ? "bg-zinc-300 text-black"
                              : index === 2
                                ? "bg-orange-500 text-black"
                                : "bg-zinc-800"
                        }
                      `}
                    >
                      {index + 1}
                    </div>

                    {/* coin */}

                    <div>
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
                        className="
                          text-zinc-500
                          mt-1
                        "
                      >
                        ₩
                        {Number(
                          coin.price
                        ).toLocaleString()}
                      </div>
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
                          up
                            ? "text-green-400"
                            : "text-red-400"
                        }
                      `}
                    >
                      {up
                        ? "▲"
                        : "▼"}

                      {Math.abs(
                        coin.change
                      ).toFixed(2)}
                      %
                    </div>

                    <div
                      className="
                        text-zinc-500
                        text-sm
                        mt-1
                      "
                    >
                      AI SCORE
                      {" "}
                      {coin.score}
                    </div>
                  </div>
                </div>

                {/* progress */}

                <div
                  className="
                    mt-5
                    h-2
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
                        up
                          ? "bg-green-400"
                          : "bg-red-400"
                      }
                    `}
                    style={{
                      width: `${Math.min(
                        Math.abs(
                          coin.change
                        ) * 10,
                        100
                      )}%`,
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