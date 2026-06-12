"use client";

type Props = {
  coins: any[];
};

export default function LiveTicker({
  coins,
}: Props) {
  // ======================
  // safe array
  // ======================

  const safeCoins =
    Array.isArray(coins)
      ? coins
      : [];

  // ======================
  // ui
  // ======================

  return (
    <div
      className="
        relative
        overflow-hidden
        rounded-[30px]
        border
        border-zinc-800
        bg-zinc-900/80
        backdrop-blur-xl
        py-4
      "
    >
      {/* glow */}

      <div
        className="
          absolute
          inset-0
          bg-gradient-to-r
          from-green-500/5
          via-blue-500/5
          to-purple-500/5
        "
      />

      {/* ticker container */}

      <div
        className="
          flex
          gap-4
          overflow-x-auto
          scrollbar-hide
          px-4
        "
      >
        {safeCoins.map(
          (
            coin,
            index
          ) => {
            const market =
              coin?.market ||
              "UNKNOWN";

            const price =
              Number(
                coin?.price ||
                  0
              );

            const change =
              Number(
                coin?.change ||
                  0
              );

            const score =
              Number(
                coin?.score ||
                  0
              );

            const isUp =
              change >= 0;

            return (
              <div
                key={index}
                className="
                  min-w-[260px]
                  rounded-2xl
                  border
                  border-zinc-800
                  bg-black/30
                  px-5
                  py-4
                  flex
                  items-center
                  justify-between
                  transition-all
                  duration-300
                  hover:scale-[1.02]
                "
              >
                {/* left */}

                <div>
                  <div
                    className="
                      flex
                      items-center
                      gap-2
                    "
                  >
                    <div
                      className={`
                        w-2
                        h-2
                        rounded-full
                        animate-pulse
                        ${
                          isUp
                            ? "bg-green-400"
                            : "bg-red-400"
                        }
                      `}
                    />

                    <div
                      className="
                        text-lg
                        font-black
                      "
                    >
                      {market.replace(
                        "KRW-",
                        ""
                      )}
                    </div>
                  </div>

                  <div
                    className="
                      text-zinc-500
                      text-xs
                      mt-1
                    "
                  >
                    {market}
                  </div>
                </div>

                {/* right */}

                <div
                  className="
                    text-right
                  "
                >
                  <div
                    className="
                      text-xl
                      font-black
                    "
                  >
                    ₩
                    {price.toLocaleString()}
                  </div>

                  <div
                    className={`
                      text-sm
                      font-black
                      mt-1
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
                      change
                    ).toFixed(2)}
                    %
                  </div>

                  <div
                    className="
                      text-zinc-500
                      text-xs
                      mt-1
                    "
                  >
                    AI {score}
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