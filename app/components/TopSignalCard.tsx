"use client";

type Props = any;

export default function TopSignalCard({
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
        relative
        overflow-hidden
        rounded-[40px]
        border
        border-zinc-800
        bg-zinc-900/80
        backdrop-blur-2xl
        p-8
      "
    >
      {/* animated background */}

      <div
        className={`
          absolute
          top-[-180px]
          right-[-180px]
          w-[420px]
          h-[420px]
          rounded-full
          blur-3xl
          animate-pulse
          ${
            isUp
              ? "bg-green-500/20"
              : "bg-red-500/20"
          }
        `}
      />

      <div
        className="
          absolute
          bottom-[-200px]
          left-[-200px]
          w-[420px]
          h-[420px]
          rounded-full
          bg-blue-500/10
          blur-3xl
        "
      />

      {/* live badge */}

      <div
        className="
          absolute
          top-6
          right-6
          flex
          items-center
          gap-3
          px-5
          py-3
          rounded-2xl
          bg-black/40
          border
          border-zinc-800
          z-10
        "
      >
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

        <div
          className="
            text-sm
            font-black
          "
        >
          LIVE SIGNAL
        </div>
      </div>

      {/* top */}

      <div
        className="
          relative
          z-10
        "
      >
        <div
          className="
            text-zinc-500
            text-sm
            tracking-[0.2em]
          "
        >
          TOP AI SIGNAL
        </div>

        <div
          className="
            mt-4
            text-7xl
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
            mt-2
            text-zinc-500
            text-lg
          "
        >
          {market}
        </div>
      </div>

      {/* price */}

      <div
        className="
          relative
          z-10
          mt-10
        "
      >
        <div
          className="
            text-zinc-500
            text-sm
          "
        >
          CURRENT PRICE
        </div>

        <div
          className={`
            mt-3
            text-8xl
            font-black
            tracking-tight
            transition-all
            duration-300
            ${
              isUp
                ? "text-green-300"
                : "text-red-300"
            }
          `}
        >
          ₩
          {price.toLocaleString()}
        </div>

        <div
          className={`
            mt-4
            text-4xl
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
          relative
          z-10
          mt-8
          inline-flex
          items-center
          gap-3
          px-6
          py-4
          rounded-3xl
          bg-black/40
          border
          border-zinc-800
          text-xl
          font-black
        "
      >
        <div
          className="
            w-3
            h-3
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
          relative
          z-10
          grid
          grid-cols-3
          gap-4
          mt-10
        "
      >
        {/* rsi */}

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
            RSI
          </div>

          <div
            className="
              mt-3
              text-4xl
              font-black
            "
          >
            {rsi.toFixed(1)}
          </div>
        </div>

        {/* power */}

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
            POWER
          </div>

          <div
            className="
              mt-3
              text-4xl
              font-black
            "
          >
            {power}
          </div>
        </div>

        {/* volume */}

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
            VOLUME
          </div>

          <div
            className="
              mt-3
              text-4xl
              font-black
            "
          >
            x
            {volumeRatio.toFixed(
              1
            )}
          </div>
        </div>
      </div>

      {/* bottom */}

      <div
        className="
          relative
          z-10
          mt-10
        "
      >
        <div
          className="
            flex
            justify-between
            text-sm
            mb-3
          "
        >
          <div
            className="
              text-zinc-500
            "
          >
            AI CONFIDENCE
          </div>

          <div
            className="
              font-black
            "
          >
            {score}%
          </div>
        </div>

        <div
          className="
            h-4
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
                  ? "bg-gradient-to-r from-green-400 via-emerald-300 to-green-200"
                  : "bg-gradient-to-r from-red-400 via-pink-300 to-red-200"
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
    </div>
  );
}