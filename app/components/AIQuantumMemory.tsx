"use client";

import {
  useEffect,
  useState,
} from "react";

type MemoryNode = {
  node: string;

  retention: number;

  predictionMemory: number;

  mutation: number;

  neuralPower: number;

  state:
    | "STABLE"
    | "EXPANDING"
    | "CORRUPTED";

  marketBias:
    | "LONG"
    | "SHORT";
};

export default function AIQuantumMemory() {
  const [rows, setRows] =
    useState<
      MemoryNode[]
    >([]);

  useEffect(() => {
    const nodes = [
      "DELTA MEMORY",
      "OMEGA STORAGE",
      "WHALE ARCHIVE",
      "SHADOW CACHE",
      "FLOW DATABASE",
      "TREND MEMORY",
      "QUANTUM STACK",
      "INSTITUTIONAL CORE",
    ];

    const generate =
      () => {
        const next: MemoryNode[] =
          nodes.map(
            (node) => {
              const retention =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const predictionMemory =
                Math.floor(
                  40 +
                    Math.random() *
                      60
                );

              const mutation =
                Math.floor(
                  Math.random() *
                    100
                );

              const neuralPower =
                Math.floor(
                  45 +
                    Math.random() *
                      55
                );

              let state:
                | "STABLE"
                | "EXPANDING"
                | "CORRUPTED" =
                "STABLE";

              if (
                mutation >=
                70
              ) {
                state =
                  "CORRUPTED";
              } else if (
                neuralPower >=
                85
              ) {
                state =
                  "EXPANDING";
              }

              return {
                node,

                retention,

                predictionMemory,

                mutation,

                neuralPower,

                state,

                marketBias:
                  Math.random() >
                  0.5
                    ? "LONG"
                    : "SHORT",
              };
            }
          );

        next.sort(
          (a, b) =>
            b.neuralPower -
            a.neuralPower
        );

        setRows(next);
      };

    generate();

    const interval =
      setInterval(
        generate,
        1100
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
          top-[-160px]
          right-[-160px]
          w-[420px]
          h-[420px]
          rounded-full
          bg-violet-500/10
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
            QUANTUM MEMORY
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            SELF EXPANDING MARKET MEMORY SYSTEM
          </div>
        </div>

        <div
          className="
            px-5
            py-3
            rounded-2xl
            bg-violet-500
            text-white
            font-black
          "
        >
          MEMORY CORE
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
                    {row.node}
                  </div>

                  <div
                    className={`
                      mt-2
                      text-sm
                      font-black
                      ${
                        row.marketBias ===
                        "LONG"
                          ? "text-green-400"
                          : "text-red-400"
                      }
                    `}
                  >
                    {
                      row.marketBias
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
                      row.state ===
                      "STABLE"
                        ? "bg-green-500 text-black"
                        : row.state ===
                            "EXPANDING"
                          ? "bg-cyan-400 text-black"
                          : "bg-red-500 text-white"
                    }
                  `}
                >
                  {row.state}
                </div>
              </div>

              <Metric
                title="RETENTION"
                value={
                  row.retention
                }
                color="bg-cyan-400"
              />

              <Metric
                title="PREDICTION MEMORY"
                value={
                  row.predictionMemory
                }
                color="bg-green-400"
              />

              <Metric
                title="MUTATION"
                value={
                  row.mutation
                }
                color="bg-red-400"
              />

              <Metric
                title="NEURAL POWER"
                value={
                  row.neuralPower
                }
                color="bg-violet-400"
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

        <div className="font-black">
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