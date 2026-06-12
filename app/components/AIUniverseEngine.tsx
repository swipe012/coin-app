"use client";

import {
  useEffect,
  useState,
} from "react";

type Universe = {
  sector: string;

  gravity: number;

  liquidity: number;

  distortion: number;

  intelligence: number;

  state:
    | "EXPANDING"
    | "COLLAPSING"
    | "STABLE";

  direction:
    | "LONG"
    | "SHORT";
};

export default function AIUniverseEngine() {
  const [rows, setRows] =
    useState<
      Universe[]
    >([]);

  useEffect(() => {
    const sectors = [
      "BTC DIMENSION",
      "ETH NETWORK",
      "WHALE FIELD",
      "ALTCOIN SPACE",
      "SHADOW MARKET",
      "DERIVATIVE GRID",
      "QUANTUM FLOW",
      "INSTITUTIONAL VOID",
    ];

    const generate =
      () => {
        const next: Universe[] =
          sectors.map(
            (
              sector
            ) => {
              const gravity =
                Math.floor(
                  Math.random() *
                    100
                );

              const liquidity =
                Math.floor(
                  40 +
                    Math.random() *
                      60
                );

              const distortion =
                Math.floor(
                  Math.random() *
                    100
                );

              const intelligence =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              let state:
                | "EXPANDING"
                | "COLLAPSING"
                | "STABLE" =
                "STABLE";

              if (
                gravity >=
                75
              ) {
                state =
                  "EXPANDING";
              } else if (
                distortion >=
                70
              ) {
                state =
                  "COLLAPSING";
              }

              return {
                sector,

                gravity,

                liquidity,

                distortion,

                intelligence,

                state,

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
          top-[-200px]
          left-[-200px]
          w-[500px]
          h-[500px]
          rounded-full
          bg-blue-500/10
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
            UNIVERSE ENGINE
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            MULTI-DIMENSION MARKET CONTROL SYSTEM
          </div>
        </div>

        <div
          className="
            px-5
            py-3
            rounded-2xl
            bg-blue-500
            text-white
            font-black
          "
        >
          AI UNIVERSE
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
                      row.sector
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
                      row.state ===
                      "EXPANDING"
                        ? "bg-green-500 text-black"
                        : row.state ===
                            "COLLAPSING"
                          ? "bg-red-500 text-white"
                          : "bg-zinc-700 text-white"
                    }
                  `}
                >
                  {row.state}
                </div>
              </div>

              <Metric
                title="GRAVITY"
                value={
                  row.gravity
                }
                color="bg-cyan-400"
              />

              <Metric
                title="LIQUIDITY"
                value={
                  row.liquidity
                }
                color="bg-green-400"
              />

              <Metric
                title="DISTORTION"
                value={
                  row.distortion
                }
                color="bg-red-400"
              />

              <Metric
                title="INTELLIGENCE"
                value={
                  row.intelligence
                }
                color="bg-blue-400"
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