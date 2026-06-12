"use client";

type Props = {
  running: boolean;
};

export default function BalancePanel({
  running,
}: Props) {
  // fake realtime pnl

  const pnl =
    running
      ? (
          Math.random() *
          12
        ).toFixed(2)
      : "0.00";

  const today =
    running
      ? (
          Math.random() *
          5
        ).toFixed(2)
      : "0.00";

  const winrate =
    running
      ? Math.floor(
          60 +
            Math.random() *
              30
        )
      : 0;

  const trades =
    running
      ? Math.floor(
          10 +
            Math.random() *
              40
        )
      : 0;

  return (
    <div
      className="
        relative
        overflow-hidden
        rounded-[36px]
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
          w-[280px]
          h-[280px]
          rounded-full
          bg-green-500/10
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
        "
      >
        <div>
          <div
            className="
              text-zinc-500
              text-sm
            "
          >
            TOTAL BALANCE
          </div>

          <div
            className="
              text-5xl
              font-black
              mt-2
            "
          >
            ₩1,000,000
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
            ? "LIVE"
            : "STOP"}
        </div>
      </div>

      {/* pnl */}

      <div
        className="
          grid
          grid-cols-2
          gap-4
          mt-7
        "
      >
        {/* total */}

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
            TOTAL PNL
          </div>

          <div
            className="
              text-4xl
              font-black
              text-green-400
              mt-3
              animate-pulse
            "
          >
            +{pnl}%
          </div>
        </div>

        {/* today */}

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
            TODAY
          </div>

          <div
            className="
              text-4xl
              font-black
              text-blue-400
              mt-3
              animate-pulse
            "
          >
            +{today}%
          </div>
        </div>
      </div>

      {/* bottom */}

      <div
        className="
          grid
          grid-cols-2
          gap-4
          mt-4
        "
      >
        {/* winrate */}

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
              text-3xl
              font-black
              mt-3
            "
          >
            {winrate}%
          </div>
        </div>

        {/* trades */}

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
            TOTAL TRADE
          </div>

          <div
            className="
              text-3xl
              font-black
              mt-3
            "
          >
            {trades}
          </div>
        </div>
      </div>
    </div>
  );
}