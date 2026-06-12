"use client";

import {
  useEffect,
  useState,
} from "react";

export default function RealtimePnLChart() {
  const [points, setPoints] =
    useState<number[]>([
      2,
      4,
      3,
      8,
      6,
      12,
      9,
      14,
    ]);

  useEffect(() => {
    const interval =
      setInterval(() => {
        setPoints((prev) => {
          const next = [
            ...prev,
            Math.max(
              0,
              Math.min(
                20,
                prev[
                  prev.length - 1
                ] +
                  (Math.random() *
                    8 -
                    4)
              )
            ),
          ];

          if (
            next.length > 20
          ) {
            next.shift();
          }

          return next;
        });
      }, 1500);

    return () =>
      clearInterval(
        interval
      );
  }, []);

  const max =
    Math.max(...points);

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
          bottom-[-120px]
          w-[260px]
          h-[260px]
          rounded-full
          bg-blue-500/10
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
          mb-8
        "
      >
        <div>
          <div
            className="
              text-4xl
              font-black
            "
          >
            REALTIME PNL
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            LIVE AI PROFIT FLOW
          </div>
        </div>

        <div
          className="
            px-5
            py-3
            rounded-2xl
            bg-green-500
            text-black
            font-black
            text-xl
          "
        >
          +
          {points[
            points.length - 1
          ].toFixed(1)}
          %
        </div>
      </div>

      {/* chart */}

      <div
        className="
          relative
          z-10
          h-[320px]
          flex
          items-end
          gap-2
        "
      >
        {points.map(
          (
            point,
            index
          ) => {
            const height =
              (point / max) *
              100;

            const up =
              index === 0
                ? true
                : point >=
                  points[
                    index - 1
                  ];

            return (
              <div
                key={index}
                className="
                  flex-1
                  h-full
                  flex
                  items-end
                "
              >
                <div
                  className={`
                    w-full
                    rounded-t-2xl
                    transition-all
                    duration-500
                    ${
                      up
                        ? "bg-gradient-to-t from-green-500 to-emerald-300"
                        : "bg-gradient-to-t from-red-500 to-orange-300"
                    }
                  `}
                  style={{
                    height: `${height}%`,
                  }}
                />
              </div>
            );
          }
        )}
      </div>

      {/* footer */}

      <div
        className="
          relative
          z-10
          mt-6
          grid
          grid-cols-3
          gap-4
        "
      >
        <Stat
          label="WIN RATE"
          value="84%"
        />

        <Stat
          label="AUTO TRADE"
          value="LIVE"
        />

        <Stat
          label="POSITIONS"
          value="12"
        />
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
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
          text-sm
        "
      >
        {label}
      </div>

      <div
        className="
          text-3xl
          font-black
          mt-2
        "
      >
        {value}
      </div>
    </div>
  );
}