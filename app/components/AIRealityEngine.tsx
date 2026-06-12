"use client";

import {
  useEffect,
  useState,
} from "react";

type Reality = {
  engine: string;

  confidence: number;

  fakeProbability: number;

  trapZone: number;

  smartMoney: number;

  aiDecision:
    | "ENTER"
    | "WAIT"
    | "ESCAPE";

  phase:
    | "BULL"
    | "BEAR"
    | "TRAP";
};

export default function AIRealityEngine() {
  const [rows, setRows] =
    useState<
      Reality[]
    >([]);

  useEffect(() => {
    const engines = [
      "SMART MONEY",
      "WHALE TRAP",
      "DARK FLOW",
      "LIQ HUNTER",
      "MOMENTUM AI",
      "TREND CORE",
      "HFT DETECTOR",
      "MARKET REALITY",
    ];

    const generate =
      () => {
        const next: Reality[] =
          engines.map(
            (
              engine
            ) => {
              const confidence =
                Math.floor(
                  40 +
                    Math.random() *
                      60
                );

              const fakeProbability =
                Math.floor(
                  Math.random() *
                    100
                );

              const trapZone =
                Math.floor(
                  Math.random() *
                    100
                );

              const smartMoney =
                Math.floor(
                  20 +
                    Math.random() *
                      80
                );

              let aiDecision:
                | "ENTER"
                | "WAIT"
                | "ESCAPE" =
                "WAIT";

              if (
                confidence >=
                  75 &&
                fakeProbability <
                  45
              ) {
                aiDecision =
                  "ENTER";
              }

              if (
                trapZone >=
                  70 ||
                fakeProbability >=
                  70
              ) {
                aiDecision =
                  "ESCAPE";
              }

              let phase:
                | "BULL"
                | "BEAR"
                | "TRAP" =
                "BULL";

              if (
                trapZone >=
                65
              ) {
                phase =
                  "TRAP";
              } else if (
                smartMoney <
                40
              ) {
                phase =
                  "BEAR";
              }

              return {
                engine,

                confidence,

                fakeProbability,

                trapZone,

                smartMoney,

                aiDecision,

                phase,
              };
            }
          );

        next.sort(
          (a, b) =>
            b.confidence -
            a.confidence
        );

        setRows(next);
      };

    generate();

    const interval =
      setInterval(
        generate,
        1400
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
          right-[-180px]
          top-[-180px]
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
            REALITY ENGINE
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            AI MARKET TRUTH ANALYZER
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
          AI ACTIVE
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
                      row.engine
                    }
                  </div>

                  <div
                    className={`
                      mt-2
                      text-sm
                      font-black
                      ${
                        row.phase ===
                        "BULL"
                          ? "text-green-400"
                          : row.phase ===
                              "BEAR"
                            ? "text-red-400"
                            : "text-yellow-400"
                      }
                    `}
                  >
                    {
                      row.phase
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
                      row.aiDecision ===
                      "ENTER"
                        ? "bg-green-500 text-black"
                        : row.aiDecision ===
                            "WAIT"
                          ? "bg-yellow-400 text-black"
                          : "bg-red-500 text-white"
                    }
                  `}
                >
                  {
                    row.aiDecision
                  }
                </div>
              </div>

              <Metric
                title="CONFIDENCE"
                value={
                  row.confidence
                }
                color="bg-cyan-400"
              />

              <Metric
                title="FAKE PROBABILITY"
                value={
                  row.fakeProbability
                }
                color="bg-red-400"
              />

              <Metric
                title="TRAP ZONE"
                value={
                  row.trapZone
                }
                color="bg-yellow-400"
              />

              <Metric
                title="SMART MONEY"
                value={
                  row.smartMoney
                }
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