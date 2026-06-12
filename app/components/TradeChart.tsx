"use client";

type Props = {
  logs: any[];
};

export default function TradeChart({
  logs,
}: Props) {
  // =====================
  // chart data
  // =====================

  const profits =
    logs
      .filter(
        (l) =>
          l.profit !==
          undefined
      )
      .map(
        (l) =>
          Number(
            l.profit
          )
      );

  // 기본값

  const data =
    profits.length > 0
      ? profits
      : [0, 0, 0, 0];

  const width = 900;

  const height = 260;

  const min =
    Math.min(...data);

  const max =
    Math.max(...data);

  const range =
    max - min || 1;

  const points =
    data
      .map(
        (
          value,
          index
        ) => {
          const x =
            (index /
              (data.length -
                1 || 1)) *
            width;

          const y =
            height -
            ((value -
              min) /
              range) *
              height;

          return `${x},${y}`;
        }
      )
      .join(" ");

  const latest =
    data[
      data.length - 1
    ];

  const isUp =
    latest >= 0;

  return (
    <div
      className="
        relative
        overflow-hidden
        bg-zinc-900/80
        border
        border-zinc-800
        rounded-[34px]
        p-6
        backdrop-blur-xl
      "
    >
      {/* bg glow */}

      <div
        className={`
          absolute
          right-[-100px]
          top-[-100px]
          w-[300px]
          h-[300px]
          rounded-full
          blur-3xl
          ${
            isUp
              ? "bg-green-500/10"
              : "bg-red-500/10"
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
              text-3xl
              font-black
              tracking-tight
            "
          >
            LIVE PNL FLOW
          </div>

          <div
            className="
              text-zinc-500
              text-sm
              mt-1
            "
          >
            REALTIME PERFORMANCE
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
            CURRENT
          </div>

          <div
            className={`
              text-4xl
              font-black
              mt-1
              ${
                isUp
                  ? "text-green-400"
                  : "text-red-400"
              }
            `}
          >
            {latest > 0
              ? "+"
              : ""}
            {latest.toFixed(
              2
            )}
            %
          </div>
        </div>
      </div>

      {/* chart */}

      <div
        className="
          relative
          h-[260px]
          rounded-[28px]
          bg-black/30
          border
          border-zinc-800
          overflow-hidden
          p-4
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

        {/* chart */}

        <svg
          width="100%"
          height="100%"
          viewBox={`0 0 ${width} ${height}`}
          className="
            relative
            z-10
          "
        >
          {/* glow */}

          <polyline
            fill="none"
            stroke={
              isUp
                ? "#4ade80"
                : "#f87171"
            }
            strokeWidth="12"
            opacity="0.15"
            points={points}
          />

          {/* line */}

          <polyline
            fill="none"
            stroke={
              isUp
                ? "#4ade80"
                : "#f87171"
            }
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={points}
          />

          {/* end point */}

          {points && (
            <circle
              cx={
                points
                  .split(" ")
                  [
                    data.length -
                      1
                  ]
                  ?.split(
                    ","
                  )[0]
              }
              cy={
                points
                  .split(" ")
                  [
                    data.length -
                      1
                  ]
                  ?.split(
                    ","
                  )[1]
              }
              r="8"
              fill={
                isUp
                  ? "#4ade80"
                  : "#f87171"
              }
            />
          )}
        </svg>

        {/* live badge */}

        <div
          className="
            absolute
            top-4
            right-4
            flex
            items-center
            gap-2
            bg-black/40
            border
            border-zinc-800
            px-3
            py-2
            rounded-2xl
            backdrop-blur-xl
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
              text-xs
              text-zinc-400
            "
          >
            LIVE
          </div>
        </div>
      </div>

      {/* bottom stats */}

      <div
        className="
          grid
          grid-cols-3
          gap-3
          mt-5
        "
      >
        {/* trades */}

        <div
          className="
            bg-black/30
            border
            border-zinc-800
            rounded-3xl
            p-4
          "
        >
          <div
            className="
              text-zinc-500
              text-xs
            "
          >
            TRADES
          </div>

          <div
            className="
              text-3xl
              font-black
              mt-2
            "
          >
            {logs.length}
          </div>
        </div>

        {/* best */}

        <div
          className="
            bg-black/30
            border
            border-zinc-800
            rounded-3xl
            p-4
          "
        >
          <div
            className="
              text-zinc-500
              text-xs
            "
          >
            BEST
          </div>

          <div
            className="
              text-3xl
              font-black
              text-green-400
              mt-2
            "
          >
            +
            {Math.max(
              ...data
            ).toFixed(1)}
            %
          </div>
        </div>

        {/* worst */}

        <div
          className="
            bg-black/30
            border
            border-zinc-800
            rounded-3xl
            p-4
          "
        >
          <div
            className="
              text-zinc-500
              text-xs
            "
          >
            WORST
          </div>

          <div
            className="
              text-3xl
              font-black
              text-red-400
              mt-2
            "
          >
            {Math.min(
              ...data
            ).toFixed(1)}
            %
          </div>
        </div>
      </div>
    </div>
  );
}