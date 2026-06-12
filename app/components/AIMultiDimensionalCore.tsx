"use client";

import {
  useEffect,
  useState,
} from "react";

type Dimension = {
  world: string;

  volatility: number;

  whaleForce: number;

  neuralDensity: number;

  sync: number;

  phase:
    | "ASCENSION"
    | "COLLAPSE"
    | "BALANCED";

  direction:
    | "LONG"
    | "SHORT";
};

export default function AIMultiDimensionalCore() {
  const [rows, setRows] =
    useState<
      Dimension[]
    >([]);

  useEffect(() => {
    const worlds = [
      "BTC PRIME",
      "ETH MATRIX",
      "SHADOW REALM",
      "WHALE DOMAIN",
      "ALT SECTOR",
      "FUTURE GRID",
      "LIQUIDITY VOID",
      "QUANTUM MARKET",
    ];

    const generate =
      () => {
        const next: Dimension[] =
          worlds.map(
            (world) => {
              const volatility =
                Math.floor(
                  Math.random() *
                    100
                );

              const whaleForce =
                Math.floor(
                  40 +
                    Math.random() *
                      60
                );

              const neuralDensity =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const sync =
                Math.floor(
                  Math.random() *
                    100
                );

              let phase:
                | "ASCENSION"
                | "COLLAPSE"
                | "BALANCED" =
                "BALANCED";

              if (
                whaleForce >=
                80
              ) {
                phase =
                  "ASCENSION";
              } else if (
                volatility >=
                75
              ) {
                phase =
                  "COLLAPSE";
              }

              return {
                world,

                volatility,

                whaleForce,

                neuralDensity,

                sync,

                phase,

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
            b.neuralDensity -
            a.neuralDensity
        );

        setRows(next);
      };

    generate();

    const interval =
      setInterval(
        generate,
        1200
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
          w-[500px]
          h-[500px]
          rounded-full
          bg-purple-500/10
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
            MULTI DIMENSIONAL CORE
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            PARALLEL MARKET INTELLIGENCE SYSTEM
          </div>
        </div>

        <div
          className="
            px-5
            py-3
            rounded-2xl
            bg-purple-500
            text-white
            font-black
          "
        >
          AI CORE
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
                    {row.world}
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
                      row.phase ===
                      "ASCENSION"
                        ? "bg-green-500 text-black"
                        : row.phase ===
                            "COLLAPSE"
                          ? "bg-red-500 text-white"
                          : "bg-zinc-700 text-white"
                    }
                  `}
                >
                  {row.phase}
                </div>
              </div>

              <Metric
                title="VOLATILITY"
                value={
                  row.volatility
                }
                color="bg-red-400"
              />

              <Metric
                title="WHALE FORCE"
                value={
                  row.whaleForce
                }
                color="bg-cyan-400"
              />

              <Metric
                title="NEURAL DENSITY"
                value={
                  row.neuralDensity
                }
                color="bg-purple-400"
              />

              <Metric
                title="SYNC"
                value={row.sync}
                color="bg-green-400"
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