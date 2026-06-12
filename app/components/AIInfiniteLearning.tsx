"use client";

import {
  useEffect,
  useState,
} from "react";

type Learning = {
  module: string;

  learningRate: number;

  adaptation: number;

  memoryGrowth: number;

  intelligence: number;

  status:
    | "LEARNING"
    | "EVOLVED"
    | "REBUILDING";

  direction:
    | "LONG"
    | "SHORT";
};

export default function AIInfiniteLearning() {
  const [rows, setRows] =
    useState<
      Learning[]
    >([]);

  useEffect(() => {
    const modules = [
      "NEURAL CORE",
      "MARKET MEMORY",
      "WHALE PATTERN",
      "VOLATILITY AI",
      "TREND MATRIX",
      "QUANTUM FLOW",
      "ORDERBOOK DNA",
      "SMART MONEY AI",
    ];

    const generate =
      () => {
        const next: Learning[] =
          modules.map(
            (
              module
            ) => {
              const learningRate =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const adaptation =
                Math.floor(
                  40 +
                    Math.random() *
                      60
                );

              const memoryGrowth =
                Math.floor(
                  30 +
                    Math.random() *
                      70
                );

              const intelligence =
                Math.floor(
                  55 +
                    Math.random() *
                      45
                );

              let status:
                | "LEARNING"
                | "EVOLVED"
                | "REBUILDING" =
                "LEARNING";

              if (
                intelligence >=
                90
              ) {
                status =
                  "EVOLVED";
              } else if (
                adaptation <=
                45
              ) {
                status =
                  "REBUILDING";
              }

              return {
                module,

                learningRate,

                adaptation,

                memoryGrowth,

                intelligence,

                status,

                direction:
                  Math.random() >
                  0.5
                    ? "LONG"
                    : "SHORT",
              };
            }
          );

        next.sort(
          (a, b) =>
            b.intelligence -
            a.intelligence
        );

        setRows(next);
      };

    generate();

    const interval =
      setInterval(
        generate,
        900
      );

    return () =>
      clearInterval(
        interval
      );
  }, []);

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
        p-6
      "
    >
      <div
        className="
          absolute
          bottom-[-180px]
          left-[-180px]
          w-[420px]
          h-[420px]
          rounded-full
          bg-indigo-500/10
          blur-3xl
        "
      />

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
              text-5xl
              font-black
            "
          >
            INFINITE LEARNING
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            SELF IMPROVING AI EVOLUTION ENGINE
          </div>
        </div>

        <div
          className="
            px-5
            py-3
            rounded-2xl
            bg-indigo-500
            text-white
            font-black
          "
        >
          SELF LEARNING
        </div>
      </div>

      <div
        className="
          relative
          z-10
          grid
          grid-cols-1
          xl:grid-cols-2
          gap-5
        "
      >
        {rows.map(
          (
            row,
            index
          ) => (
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
              <div
                className="
                  flex
                  items-center
                  justify-between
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
                    {
                      row.module
                    }
                  </div>

                  <div
                    className={`
                      mt-2
                      text-sm
                      font-black
                      ${
                        row.direction ===
                        "LONG"
                          ? "text-green-400"
                          : "text-red-400"
                      }
                    `}
                  >
                    {
                      row.direction
                    }
                  </div>
                </div>

                <div
                  className={`
                    px-4
                    py-2
                    rounded-xl
                    text-xs
                    font-black
                    ${
                      row.status ===
                      "EVOLVED"
                        ? "bg-green-500 text-black"
                        : row.status ===
                            "LEARNING"
                          ? "bg-yellow-400 text-black"
                          : "bg-red-500 text-white"
                    }
                  `}
                >
                  {
                    row.status
                  }
                </div>
              </div>

              <Metric
                title="LEARNING RATE"
                value={
                  row.learningRate
                }
                color="bg-cyan-400"
              />

              <Metric
                title="ADAPTATION"
                value={
                  row.adaptation
                }
                color="bg-green-400"
              />

              <Metric
                title="MEMORY GROWTH"
                value={
                  row.memoryGrowth
                }
                color="bg-yellow-400"
              />

              <Metric
                title="INTELLIGENCE"
                value={
                  row.intelligence
                }
                color="bg-indigo-400"
              />
            </div>
          )
        )}
      </div>
    </div>
  );
}

function Metric({
  title,
  value,
  color,
}: {
  title: string;

  value: number;

  color: string;
}) {
  return (
    <div className="mb-4">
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
            text-sm
            text-zinc-500
            font-bold
          "
        >
          {title}
        </div>

        <div
          className="
            font-black
          "
        >
          {value}%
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
          className={`
            h-full
            ${color}
          `}
          style={{
            width: `${value}%`,
          }}
        />
      </div>
    </div>
  );
}