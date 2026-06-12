"use client";

import {
  useEffect,
  useState,
} from "react";

type BrainData = {
  sector: string;

  dominance: number;

  aggression: number;

  stealth: number;

  prediction: number;

  aiMode:
    | "ACCUMULATION"
    | "DISTRIBUTION"
    | "HUNTING";

  direction:
    | "LONG"
    | "SHORT";
};

export default function AIInstitutionalBrain() {
  const [rows, setRows] =
    useState<
      BrainData[]
    >([]);

  useEffect(() => {
    const sectors = [
      "BTC CORE",
      "ETH FLOW",
      "ALT INDEX",
      "MEME ZONE",
      "KOREA FLOW",
      "US SESSION",
      "EU SESSION",
      "DARKPOOL",
    ];

    const generate =
      () => {
        const next: BrainData[] =
          sectors.map(
            (
              sector
            ) => {
              const dominance =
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

              const stealth =
                Math.floor(
                  Math.random() *
                    100
                );

              const prediction =
                Math.floor(
                  45 +
                    Math.random() *
                      55
                );

              let aiMode:
                | "ACCUMULATION"
                | "DISTRIBUTION"
                | "HUNTING" =
                "ACCUMULATION";

              if (
                aggression >=
                70
              ) {
                aiMode =
                  "HUNTING";
              } else if (
                stealth >=
                65
              ) {
                aiMode =
                  "DISTRIBUTION";
              }

              return {
                sector,

                dominance,

                aggression,

                stealth,

                prediction,

                aiMode,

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
            b.prediction -
            a.prediction
        );

        setRows(next);
      };

    generate();

    const interval =
      setInterval(
        generate,
        1500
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
          left-[-180px]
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
            INSTITUTIONAL BRAIN
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            AI MARKET DOMINANCE ANALYZER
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
          AI THINKING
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
                      row.aiMode ===
                      "ACCUMULATION"
                        ? "bg-green-500 text-black"
                        : row.aiMode ===
                            "DISTRIBUTION"
                          ? "bg-yellow-400 text-black"
                          : "bg-red-500 text-white"
                    }
                  `}
                >
                  {
                    row.aiMode
                  }
                </div>
              </div>

              <Metric
                title="DOMINANCE"
                value={
                  row.dominance
                }
                color="bg-cyan-400"
              />

              <Metric
                title="AGGRESSION"
                value={
                  row.aggression
                }
                color="bg-red-400"
              />

              <Metric
                title="STEALTH"
                value={
                  row.stealth
                }
                color="bg-yellow-400"
              />

              <Metric
                title="PREDICTION"
                value={
                  row.prediction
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