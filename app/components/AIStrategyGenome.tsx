"use client";

import {
  useEffect,
  useState,
} from "react";

type Genome = {
  strategy: string;

  adaptation: number;

  survival: number;

  mutation: number;

  dominance: number;

  direction:
    | "LONG"
    | "SHORT";

  evolution:
    | "EVOLVING"
    | "DOMINATING"
    | "COLLAPSING";
};

export default function AIStrategyGenome() {
  const [rows, setRows] =
    useState<
      Genome[]
    >([]);

  useEffect(() => {
    const strategies = [
      "SCALPING CORE",
      "TREND HUNTER",
      "WHALE FOLLOW",
      "LIQUIDITY RAID",
      "MEAN REVERT",
      "MOMENTUM AI",
      "QUANT FLOW",
      "SMART MONEY",
    ];

    const generate =
      () => {
        const next: Genome[] =
          strategies.map(
            (
              strategy
            ) => {
              const adaptation =
                Math.floor(
                  40 +
                    Math.random() *
                      60
                );

              const survival =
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

              const dominance =
                Math.floor(
                  30 +
                    Math.random() *
                      70
                );

              let evolution:
                | "EVOLVING"
                | "DOMINATING"
                | "COLLAPSING" =
                "EVOLVING";

              if (
                dominance >=
                80
              ) {
                evolution =
                  "DOMINATING";
              } else if (
                survival <=
                45
              ) {
                evolution =
                  "COLLAPSING";
              }

              return {
                strategy,

                adaptation,

                survival,

                mutation,

                dominance,

                direction:
                  Math.random() >
                  0.5
                    ? "LONG"
                    : "SHORT",

                evolution,
              };
            }
          );

        next.sort(
          (a, b) =>
            b.dominance -
            a.dominance
        );

        setRows(next);
      };

    generate();

    const interval =
      setInterval(
        generate,
        1000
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
          top-[-180px]
          right-[-180px]
          w-[420px]
          h-[420px]
          rounded-full
          bg-emerald-500/10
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
            STRATEGY GENOME
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            SELF EVOLVING AI STRATEGY SYSTEM
          </div>
        </div>

        <div
          className="
            px-5
            py-3
            rounded-2xl
            bg-emerald-500
            text-black
            font-black
          "
        >
          EVOLUTION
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
                      row.strategy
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
                      row.evolution ===
                      "DOMINATING"
                        ? "bg-green-500 text-black"
                        : row.evolution ===
                            "EVOLVING"
                          ? "bg-yellow-400 text-black"
                          : "bg-red-500 text-white"
                    }
                  `}
                >
                  {
                    row.evolution
                  }
                </div>
              </div>

              <Metric
                title="ADAPTATION"
                value={
                  row.adaptation
                }
                color="bg-cyan-400"
              />

              <Metric
                title="SURVIVAL"
                value={
                  row.survival
                }
                color="bg-green-400"
              />

              <Metric
                title="MUTATION"
                value={
                  row.mutation
                }
                color="bg-yellow-400"
              />

              <Metric
                title="DOMINANCE"
                value={
                  row.dominance
                }
                color="bg-emerald-400"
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