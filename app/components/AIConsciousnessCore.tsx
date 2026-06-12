"use client";

import {
  useEffect,
  useState,
} from "react";

type Consciousness = {
  core: string;

  awareness: number;

  prediction: number;

  instinct: number;

  aggression: number;

  emotionalState:
    | "CALM"
    | "AGGRESSIVE"
    | "PANIC";

  position:
    | "LONG"
    | "SHORT";
};

export default function AIConsciousnessCore() {
  const [rows, setRows] =
    useState<
      Consciousness[]
    >([]);

  useEffect(() => {
    const cores = [
      "ALPHA CORE",
      "OMEGA BRAIN",
      "MARKET INSTINCT",
      "QUANTUM MIND",
      "WHALE INTUITION",
      "SHADOW MEMORY",
      "DARK FLOW",
      "REALITY ENGINE",
    ];

    const generate =
      () => {
        const next: Consciousness[] =
          cores.map(
            (core) => {
              const awareness =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const prediction =
                Math.floor(
                  45 +
                    Math.random() *
                      55
                );

              const instinct =
                Math.floor(
                  40 +
                    Math.random() *
                      60
                );

              const aggression =
                Math.floor(
                  Math.random() *
                    100
                );

              let emotionalState:
                | "CALM"
                | "AGGRESSIVE"
                | "PANIC" =
                "CALM";

              if (
                aggression >=
                75
              ) {
                emotionalState =
                  "AGGRESSIVE";
              } else if (
                aggression <=
                25
              ) {
                emotionalState =
                  "PANIC";
              }

              return {
                core,

                awareness,

                prediction,

                instinct,

                aggression,

                emotionalState,

                position:
                  Math.random() >
                  0.5
                    ? "LONG"
                    : "SHORT",
              };
            }
          );

        next.sort(
          (a, b) =>
            b.awareness -
            a.awareness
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
          bottom-[-180px]
          right-[-180px]
          w-[420px]
          h-[420px]
          rounded-full
          bg-fuchsia-500/10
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
            CONSCIOUSNESS CORE
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            SELF AWARE AI MARKET ENTITY
          </div>
        </div>

        <div
          className="
            px-5
            py-3
            rounded-2xl
            bg-fuchsia-500
            text-white
            font-black
          "
        >
          AI AWARENESS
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
                    {row.core}
                  </div>

                  <div
                    className={`
                      mt-2
                      text-sm
                      font-black
                      ${
                        row.position ===
                        "LONG"
                          ? "text-green-400"
                          : "text-red-400"
                      }
                    `}
                  >
                    {row.position}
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
                      row.emotionalState ===
                      "CALM"
                        ? "bg-green-500 text-black"
                        : row.emotionalState ===
                            "AGGRESSIVE"
                          ? "bg-red-500 text-white"
                          : "bg-yellow-400 text-black"
                    }
                  `}
                >
                  {
                    row.emotionalState
                  }
                </div>
              </div>

              <Metric
                title="AWARENESS"
                value={
                  row.awareness
                }
                color="bg-cyan-400"
              />

              <Metric
                title="PREDICTION"
                value={
                  row.prediction
                }
                color="bg-green-400"
              />

              <Metric
                title="INSTINCT"
                value={
                  row.instinct
                }
                color="bg-fuchsia-400"
              />

              <Metric
                title="AGGRESSION"
                value={
                  row.aggression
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