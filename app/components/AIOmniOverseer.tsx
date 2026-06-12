"use client";

import {
  useEffect,
  useState,
} from "react";

type OverseerNode = {
  sector: string;

  aiControl: number;

  domination: number;

  execution: number;

  corruption: number;

  phase:
    | "DOMINATING"
    | "CRITICAL"
    | "BALANCED";

  bias:
    | "LONG"
    | "SHORT";
};

export default function AIOmniOverseer() {
  const [rows, setRows] =
    useState<
      OverseerNode[]
    >([]);

  useEffect(() => {
    const sectors = [
      "BTC NETWORK",
      "ETH MATRIX",
      "DARK POOL",
      "WHALE BRAIN",
      "AI EXECUTION",
      "SHADOW GRID",
      "QUANTUM CORE",
      "GLOBAL FLOW",
    ];

    const generate =
      () => {
        const next: OverseerNode[] =
          sectors.map(
            (
              sector
            ) => {
              const aiControl =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const domination =
                Math.floor(
                  Math.random() *
                    100
                );

              const execution =
                Math.floor(
                  40 +
                    Math.random() *
                      60
                );

              const corruption =
                Math.floor(
                  Math.random() *
                    100
                );

              let phase:
                | "DOMINATING"
                | "CRITICAL"
                | "BALANCED" =
                "BALANCED";

              if (
                aiControl >=
                90
              ) {
                phase =
                  "DOMINATING";
              } else if (
                corruption >=
                75
              ) {
                phase =
                  "CRITICAL";
              }

              return {
                sector,

                aiControl,

                domination,

                execution,

                corruption,

                phase,

                bias:
                  Math.random() >
                  0.5
                    ? "LONG"
                    : "SHORT",
              };
            }
          );

        next.sort(
          (a, b) =>
            b.aiControl -
            a.aiControl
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
          top-[-200px]
          left-[-200px]
          w-[500px]
          h-[500px]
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
            OMNI OVERSEER
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            ABSOLUTE MARKET DOMINATION SYSTEM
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
          OVERSEER AI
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
                        row.bias ===
                        "LONG"
                          ? "text-green-400"
                          : "text-red-400"
                      }
                    `}
                  >
                    {row.bias}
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
                      "DOMINATING"
                        ? "bg-green-500 text-black"
                        : row.phase ===
                            "CRITICAL"
                          ? "bg-red-500 text-white"
                          : "bg-zinc-700 text-white"
                    }
                  `}
                >
                  {row.phase}
                </div>
              </div>

              <Metric
                title="AI CONTROL"
                value={
                  row.aiControl
                }
                color="bg-indigo-400"
              />

              <Metric
                title="DOMINATION"
                value={
                  row.domination
                }
                color="bg-cyan-400"
              />

              <Metric
                title="EXECUTION"
                value={
                  row.execution
                }
                color="bg-green-400"
              />

              <Metric
                title="CORRUPTION"
                value={
                  row.corruption
                }
                color="bg-red-400"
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