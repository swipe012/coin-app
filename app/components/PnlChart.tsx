"use client";

type Props = {
  running: boolean;
};

export default function PnlChart({
  running,
}: Props) {
  // ======================
  // fake chart data
  // ======================

  const points = [
    80, 78, 82, 88, 90,
    94, 92, 98, 104,
    110, 116, 120,
  ];

  // ======================
  // make path
  // ======================

  const path =
    points
      .map(
        (
          point,
          index
        ) => {
          const x =
            index * 35;

          const y =
            160 - point;

          return `${
            index === 0
              ? "M"
              : "L"
          } ${x} ${y}`;
        }
      )
      .join(" ");

  // ======================
  // ui
  // ======================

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
        h-[360px]
      "
    >
      {/* glow */}

      <div
        className="
          absolute
          top-[-160px]
          right-[-160px]
          w-[380px]
          h-[380px]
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
            PNL CHART
          </div>

          <div
            className="
              text-zinc-500
              text-sm
              mt-1
            "
          >
            REALTIME PROFIT FLOW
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
                : "bg-zinc-800 text-zinc-400"
            }
          `}
        >
          {running
            ? "LIVE"
            : "STOP"}
        </div>
      </div>

      {/* chart */}

      <div
        className="
          relative
          mt-10
          h-[220px]
          rounded-[30px]
          border
          border-zinc-800
          bg-black/30
          overflow-hidden
        "
      >
        {/* grid */}

        <div
          className="
            absolute
            inset-0
            opacity-20
          "
        >
          {[...Array(6)].map(
            (_, i) => (
              <div
                key={i}
                className="
                  absolute
                  left-0
                  right-0
                  border-t
                  border-zinc-700
                "
                style={{
                  top: `${
                    i * 20
                  }%`,
                }}
              />
            )
          )}
        </div>

        {/* area */}

        <svg
          viewBox="0 0 420 220"
          className="
            absolute
            inset-0
            w-full
            h-full
          "
        >
          <defs>
            <linearGradient
              id="fillGradient"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="0%"
                stopColor="#4ade80"
                stopOpacity="0.5"
              />

              <stop
                offset="100%"
                stopColor="#4ade80"
                stopOpacity="0"
              />
            </linearGradient>
          </defs>

          {/* fill */}

          <path
            d={`${path} L 420 220 L 0 220 Z`}
            fill="url(#fillGradient)"
          />

          {/* line */}

          <path
            d={path}
            fill="none"
            stroke="#4ade80"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* floating pnl */}

        <div
          className="
            absolute
            top-6
            right-6
            px-5
            py-3
            rounded-2xl
            bg-black/50
            border
            border-zinc-800
          "
        >
          <div
            className="
              text-zinc-500
              text-xs
            "
          >
            CURRENT PNL
          </div>

          <div
            className="
              text-3xl
              font-black
              text-green-400
              mt-2
              animate-pulse
            "
          >
            +12.48%
          </div>
        </div>
      </div>

      {/* bottom stats */}

      <div
        className="
          grid
          grid-cols-3
          gap-4
          mt-6
        "
      >
        {/* daily */}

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
              text-xs
            "
          >
            DAILY
          </div>

          <div
            className="
              text-2xl
              font-black
              text-green-400
              mt-2
            "
          >
            +4.2%
          </div>
        </div>

        {/* weekly */}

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
              text-xs
            "
          >
            WEEKLY
          </div>

          <div
            className="
              text-2xl
              font-black
              text-blue-400
              mt-2
            "
          >
            +18.6%
          </div>
        </div>

        {/* monthly */}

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
              text-xs
            "
          >
            MONTHLY
          </div>

          <div
            className="
              text-2xl
              font-black
              text-purple-400
              mt-2
            "
          >
            +52.1%
          </div>
        </div>
      </div>
    </div>
  );
}