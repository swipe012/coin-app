"use client";

type Props = {
  running: boolean;
};

export default function AutoTradePanel({
  running,
}: Props) {
  // ======================
  // fake position
  // ======================

  const positions = [
    {
      market: "BTC",
      side: "LONG",
      pnl: "+4.28%",
      amount: "₩420,000",
    },

    {
      market: "ETH",
      side: "LONG",
      pnl: "+2.14%",
      amount: "₩210,000",
    },

    {
      market: "SOL",
      side: "SHORT",
      pnl: "-1.22%",
      amount: "₩130,000",
    },
  ];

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
          left-[-140px]
          w-[320px]
          h-[320px]
          rounded-full
          bg-blue-500/10
          blur-3xl
        "
      />

      {/* top */}

      <div
        className="
          relative
          flex
          justify-between
          items-center
          z-10
        "
      >
        <div>
          <div
            className="
              text-4xl
              font-black
            "
          >
            AUTO TRADE
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            LIVE POSITION
            ENGINE
          </div>
        </div>

        <div
          className={`
            px-5
            py-3
            rounded-2xl
            font-black
            ${
              running
                ? "bg-green-500 text-black"
                : "bg-red-500 text-white"
            }
          `}
        >
          {running
            ? "ACTIVE"
            : "OFFLINE"}
        </div>
      </div>

      {/* stats */}

      <div
        className="
          grid
          grid-cols-3
          gap-4
          mt-8
        "
      >
        {/* active */}

        <div
          className="
            rounded-3xl
            border
            border-zinc-800
            bg-black/30
            p-5
          "
        >
          <div
            className="
              text-zinc-500
              text-xs
            "
          >
            ACTIVE
          </div>

          <div
            className="
              text-4xl
              font-black
              mt-3
            "
          >
            3
          </div>
        </div>

        {/* win */}

        <div
          className="
            rounded-3xl
            border
            border-zinc-800
            bg-black/30
            p-5
          "
        >
          <div
            className="
              text-zinc-500
              text-xs
            "
          >
            WIN RATE
          </div>

          <div
            className="
              text-4xl
              font-black
              text-green-400
              mt-3
            "
          >
            82%
          </div>
        </div>

        {/* leverage */}

        <div
          className="
            rounded-3xl
            border
            border-zinc-800
            bg-black/30
            p-5
          "
        >
          <div
            className="
              text-zinc-500
              text-xs
            "
          >
            LEVERAGE
          </div>

          <div
            className="
              text-4xl
              font-black
              mt-3
            "
          >
            x5
          </div>
        </div>
      </div>

      {/* positions */}

      <div
        className="
          mt-8
          space-y-4
        "
      >
        {positions.map(
          (
            pos,
            index
          ) => {
            const isLong =
              pos.side ===
              "LONG";

            const positive =
              pos.pnl.includes(
                "+"
              );

            return (
              <div
                key={index}
                className="
                  rounded-3xl
                  border
                  border-zinc-800
                  bg-black/30
                  p-5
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
                    gap-4
                  "
                >
                  <div
                    className={`
                      w-4
                      h-4
                      rounded-full
                      animate-pulse
                      ${
                        isLong
                          ? "bg-green-400"
                          : "bg-red-400"
                      }
                    `}
                  />

                  <div>
                    <div
                      className="
                        text-2xl
                        font-black
                      "
                    >
                      {pos.market}
                    </div>

                    <div
                      className="
                        text-zinc-500
                        text-sm
                        mt-1
                      "
                    >
                      {pos.side}
                    </div>
                  </div>
                </div>

                {/* center */}

                <div
                  className="
                    text-center
                  "
                >
                  <div
                    className="
                      text-zinc-500
                      text-xs
                    "
                  >
                    POSITION
                  </div>

                  <div
                    className="
                      text-xl
                      font-black
                      mt-1
                    "
                  >
                    {pos.amount}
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
                      text-zinc-500
                      text-xs
                    "
                  >
                    PNL
                  </div>

                  <div
                    className={`
                      text-3xl
                      font-black
                      mt-1
                      animate-pulse
                      ${
                        positive
                          ? "text-green-400"
                          : "text-red-400"
                      }
                    `}
                  >
                    {pos.pnl}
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