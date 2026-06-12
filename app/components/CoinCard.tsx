"use client";

type Props = any;

export default function CoinCard({
  coin,
  signal,
}: Props) {
  // ======================
  // safe data
  // ======================

  const market =
    coin?.market ||
    "UNKNOWN";

  const price =
    Number(
      coin?.price || 0
    );

  const change =
    Number(
      coin?.change || 0
    );

  const score =
    Number(
      coin?.score || 0
    );

  const rsi =
    Number(
      coin?.rsi || 0
    );

  const power =
    Number(
      coin?.power || 0
    );

  const volumeRatio =
    Number(
      coin?.volumeRatio ||
        0
    );

  // ======================
  // state
  // ======================

  const isUp =
    change >= 0;

  // ======================
  // ui
  // ======================

  return (
    <div
      className="
        group
        relative
        overflow-hidden
        rounded-[34px]
        border
        border-zinc-800
        bg-zinc-900/80
        backdrop-blur-xl
        p-5
        transition-all
        duration-300
        hover:scale-[1.02]
        hover:-translate-y-1
        hover:border-zinc-700
      "
    >
      {/* animated glow */}

      <div
        className={`
          absolute
          top-[-120px]
          right-[-120px]
          w-[260px]
          h-[260px]
          rounded-full
          blur-3xl
          transition-all
          duration-500
          ${
            isUp
              ? "bg-green-500/20"
              : "bg-red-500/20"
          }
        `}
      />

      {/* live pulse */}

      <div
        className="
          absolute
          top-4
          right-4
          flex
          items-center
          gap-2
          z-10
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
            text-[10px]
            font-black
            text-zinc-500
          "
        >
          LIVE
        </div>
      </div>

      {/* top */}

      <div
        className="
          relative
          flex
          justify-between
          items-start
        "
      >
        {/* left */}

        <div>
          <div
            className="
              text-3xl
              font-black
              tracking-tight
            "
          >
            {market.replace(
              "KRW-",
              ""
            )}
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

        {/* score */}

        <div
          className="
            rounded-2xl
            border
            border-zinc-800
            bg-black/30
            px-4
            py-3
          "
        >
          <div
            className="
              text-zinc-500
              text-[10px]
            "
          >
            AI SCORE
          </div>

          <div
            className="
              text-2xl
              font-black
              mt-1
            "
          >
            {score}
          </div>
        </div>
      </div>

      {/* price */}

      <div
        className="
          relative
          mt-7
        "
      >
        <div
          className="
            text-zinc-500
            text-xs
          "
        >
          CURRENT PRICE
        </div>

        <div
          className={`
            text-5xl
            font-black
            mt-2
            tracking-tight
            transition-all
            duration-300
            ${
              isUp
                ? "text-green-300 scale-[1.02]"
                : "text-red-300 scale-[1.02]"
            }
          `}
        >
          ₩
          {price.toLocaleString()}
        </div>

        <div
          className={`
            mt-3
            text-2xl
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
            change
          ).toFixed(2)}
          %
        </div>
      </div>

      {/* signal */}

      <div
        className="
          mt-6
          inline-flex
          items-center
          gap-2
          px-5
          py-3
          rounded-2xl
          bg-black/40
          border
          border-zinc-800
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

        {signal}
      </div>

      {/* indicators */}

      <div
        className="
          grid
          grid-cols-3
          gap-3
          mt-7
        "
      >
        {/* rsi */}

        <div
          className="
            rounded-2xl
            border
            border-zinc-800
            bg-black/30
            p-4
          "
        >
          <div
            className="
              text-zinc-500
              text-[10px]
            "
          >
            RSI
          </div>

          <div
            className="
              text-2xl
              font-black
              mt-2
            "
          >
            {rsi.toFixed(1)}
          </div>
        </div>

        {/* power */}

        <div
          className="
            rounded-2xl
            border
            border-zinc-800
            bg-black/30
            p-4
          "
        >
          <div
            className="
              text-zinc-500
              text-[10px]
            "
          >
            POWER
          </div>

          <div
            className="
              text-2xl
              font-black
              mt-2
            "
          >
            {power}
          </div>
        </div>

        {/* volume */}

        <div
          className="
            rounded-2xl
            border
            border-zinc-800
            bg-black/30
            p-4
          "
        >
          <div
            className="
              text-zinc-500
              text-[10px]
            "
          >
            VOL
          </div>

          <div
            className="
              text-2xl
              font-black
              mt-2
            "
          >
            x
            {volumeRatio.toFixed(
              1
            )}
          </div>
        </div>
      </div>

      {/* bottom progress */}

      <div
        className="
          mt-7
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
            duration-700
            ${
              isUp
                ? "bg-gradient-to-r from-green-400 to-emerald-300"
                : "bg-gradient-to-r from-red-400 to-pink-300"
            }
          `}
          style={{
            width: `${Math.min(
              score,
              100
            )}%`,
          }}
        />
      </div>
    </div>
  );
}