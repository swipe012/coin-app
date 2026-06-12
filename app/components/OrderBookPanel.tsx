"use client";

type Props = {
  coins: any[];
};

export default function OrderBookPanel({
  coins,
}: Props) {
  const top =
    coins.slice(0, 6);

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
          top-[-140px]
          right-[-140px]
          w-[320px]
          h-[320px]
          rounded-full
          bg-cyan-500/10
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
            ORDER FLOW
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            REALTIME AI ORDERBOOK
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

      {/* list */}

      <div
        className="
          space-y-4
        "
      >
        {top.map(
          (
            coin,
            index
          ) => {
            const buyPower =
              Math.floor(
                50 +
                  Math.random() *
                    50
              );

            const sellPower =
              100 -
              buyPower;

            const bullish =
              buyPower >
              sellPower;

            return (
              <div
                key={index}
                className="
                  rounded-3xl
                  border
                  border-zinc-800
                  bg-black/30
                  p-5
                "
              >
                {/* top */}

                <div
                  className="
                    flex
                    items-center
                    justify-between
                  "
                >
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
                        text-sm
                        mt-1
                      "
                    >
                      ₩
                      {Number(
                        coin.price
                      ).toLocaleString()}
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
                    {bullish
                      ? "BUY DOM"
                      : "SELL DOM"}
                  </div>
                </div>

                {/* bars */}

                <div
                  className="
                    mt-5
                  "
                >
                  {/* buy */}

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
                      BUY
                    </div>

                    <div
                      className="
                        text-sm
                        font-black
                      "
                    >
                      {buyPower}%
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
                        rounded-full
                        bg-green-400
                        transition-all
                        duration-500
                      "
                      style={{
                        width: `${buyPower}%`,
                      }}
                    />
                  </div>

                  {/* sell */}

                  <div
                    className="
                      flex
                      items-center
                      justify-between
                      mt-5
                      mb-2
                    "
                  >
                    <div
                      className="
                        text-red-400
                        font-bold
                      "
                    >
                      SELL
                    </div>

                    <div
                      className="
                        text-sm
                        font-black
                      "
                    >
                      {sellPower}%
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
                        rounded-full
                        bg-red-400
                        transition-all
                        duration-500
                      "
                      style={{
                        width: `${sellPower}%`,
                      }}
                    />
                  </div>
                </div>

                {/* bottom */}

                <div
                  className="
                    mt-5
                    flex
                    items-center
                    justify-between
                  "
                >
                  <div
                    className="
                      text-zinc-500
                      text-sm
                    "
                  >
                    AI SCORE
                  </div>

                  <div
                    className="
                      text-2xl
                      font-black
                    "
                  >
                    {coin.score}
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