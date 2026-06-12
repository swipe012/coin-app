"use client";

type Props = {
  position: any;

  coins: any[];
};

export default function PositionPanel({
  position,
  coins,
}: Props) {
  // =====================
  // no position
  // =====================

  if (!position) {
    return (
      <div
        className="
          relative
          overflow-hidden
          rounded-[34px]
          border
          border-zinc-800
          bg-zinc-900/80
          backdrop-blur-xl
          p-6
        "
      >
        {/* glow */}

        <div
          className="
            absolute
            right-[-80px]
            top-[-80px]
            w-[220px]
            h-[220px]
            rounded-full
            bg-zinc-700/10
            blur-3xl
          "
        />

        {/* title */}

        <div
          className="
            relative
            flex
            justify-between
            items-center
            mb-6
          "
        >
          <div>
            <div
              className="
                text-2xl
                font-black
              "
            >
              POSITION
            </div>

            <div
              className="
                text-zinc-500
                text-sm
                mt-1
              "
            >
              CURRENT TRADE
            </div>
          </div>

          <div
            className="
              px-4
              py-2
              rounded-2xl
              bg-zinc-800
              text-zinc-400
              text-sm
              font-bold
            "
          >
            NONE
          </div>
        </div>

        {/* center */}

        <div
          className="
            flex
            flex-col
            items-center
            justify-center
            py-10
          "
        >
          {/* icon */}

          <div
            className="
              w-24
              h-24
              rounded-full
              border
              border-zinc-800
              bg-black/30
              flex
              items-center
              justify-center
              text-4xl
            "
          >
            ⏳
          </div>

          <div
            className="
              mt-6
              text-2xl
              font-black
            "
          >
            WAITING ENTRY
          </div>

          <div
            className="
              mt-2
              text-zinc-500
              text-center
            "
          >
            AI가 실시간 분석중입니다
          </div>
        </div>

        {/* bottom */}

        <div
          className="
            grid
            grid-cols-3
            gap-3
            mt-4
          "
        >
          {/* signal */}

          <div
            className="
              bg-black/30
              border
              border-zinc-800
              rounded-2xl
              p-4
            "
          >
            <div
              className="
                text-zinc-500
                text-xs
              "
            >
              SIGNAL
            </div>

            <div
              className="
                text-lg
                font-black
                text-yellow-400
                mt-2
              "
            >
              SCAN
            </div>
          </div>

          {/* mode */}

          <div
            className="
              bg-black/30
              border
              border-zinc-800
              rounded-2xl
              p-4
            "
          >
            <div
              className="
                text-zinc-500
                text-xs
              "
            >
              MODE
            </div>

            <div
              className="
                text-lg
                font-black
                text-blue-400
                mt-2
              "
            >
              AUTO
            </div>
          </div>

          {/* status */}

          <div
            className="
              bg-black/30
              border
              border-zinc-800
              rounded-2xl
              p-4
            "
          >
            <div
              className="
                text-zinc-500
                text-xs
              "
            >
              STATUS
            </div>

            <div
              className="
                text-lg
                font-black
                text-green-400
                mt-2
              "
            >
              LIVE
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =====================
  // current coin
  // =====================

  const current =
    coins.find(
      (c) =>
        c.market ===
        position.market
    );

  const currentPrice =
    current?.price ||
    position.entryPrice;

  // =====================
  // pnl
  // =====================

  const pnl =
    ((currentPrice -
      position.entryPrice) /
      position.entryPrice) *
    100;

  const isProfit =
    pnl >= 0;

  return (
    <div
      className="
        relative
        overflow-hidden
        rounded-[34px]
        border
        border-zinc-800
        bg-zinc-900/80
        backdrop-blur-xl
        p-6
      "
    >
      {/* glow */}

      <div
        className={`
          absolute
          right-[-100px]
          top-[-100px]
          w-[260px]
          h-[260px]
          rounded-full
          blur-3xl
          ${
            isProfit
              ? "bg-green-500/15"
              : "bg-red-500/15"
          }
        `}
      />

      {/* header */}

      <div
        className="
          relative
          flex
          justify-between
          items-center
          mb-6
        "
      >
        {/* left */}

        <div>
          <div
            className="
              text-zinc-500
              text-sm
            "
          >
            ACTIVE POSITION
          </div>

          <div
            className="
              text-4xl
              font-black
              mt-2
            "
          >
            {
              position.market
            }
          </div>
        </div>

        {/* live */}

        <div
          className="
            flex
            items-center
            gap-2
            bg-black/30
            border
            border-zinc-800
            px-4
            py-3
            rounded-2xl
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

          <div
            className="
              text-sm
              text-zinc-400
            "
          >
            LIVE
          </div>
        </div>
      </div>

      {/* pnl center */}

      <div
        className="
          relative
          flex
          flex-col
          items-center
          justify-center
          py-6
        "
      >
        {/* pnl */}

        <div
          className={`
            text-7xl
            font-black
            tracking-tight
            ${
              isProfit
                ? "text-green-400"
                : "text-red-400"
            }
          `}
        >
          {isProfit
            ? "+"
            : ""}
          {pnl.toFixed(2)}
          %
        </div>

        {/* status */}

        <div
          className={`
            mt-4
            px-5
            py-3
            rounded-2xl
            text-lg
            font-black
            ${
              isProfit
                ? "bg-green-500/20 text-green-400"
                : "bg-red-500/20 text-red-400"
            }
          `}
        >
          {isProfit
            ? "PROFIT"
            : "LOSS"}
        </div>
      </div>

      {/* info */}

      <div
        className="
          grid
          grid-cols-2
          gap-4
          mt-5
        "
      >
        {/* entry */}

        <div
          className="
            bg-black/30
            border
            border-zinc-800
            rounded-3xl
            p-5
          "
        >
          <div
            className="
              text-zinc-500
              text-xs
            "
          >
            ENTRY
          </div>

          <div
            className="
              text-2xl
              font-black
              mt-2
            "
          >
            ₩
            {Number(
              position.entryPrice
            ).toLocaleString()}
          </div>
        </div>

        {/* current */}

        <div
          className="
            bg-black/30
            border
            border-zinc-800
            rounded-3xl
            p-5
          "
        >
          <div
            className="
              text-zinc-500
              text-xs
            "
          >
            CURRENT
          </div>

          <div
            className={`
              text-2xl
              font-black
              mt-2
              ${
                isProfit
                  ? "text-green-400"
                  : "text-red-400"
              }
            `}
          >
            ₩
            {Number(
              currentPrice
            ).toLocaleString()}
          </div>
        </div>
      </div>

      {/* bottom */}

      <div
        className="
          mt-5
          h-3
          rounded-full
          bg-zinc-800
          overflow-hidden
        "
      >
        <div
          className={`
            h-full
            rounded-full
            transition-all
            duration-500
            ${
              isProfit
                ? "bg-green-400"
                : "bg-red-400"
            }
          `}
          style={{
            width: `${Math.min(
              Math.abs(
                pnl
              ) * 15,
              100
            )}%`,
          }}
        />
      </div>
    </div>
  );
}