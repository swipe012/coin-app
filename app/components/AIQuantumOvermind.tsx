"use client";

import {
  useEffect,
  useState,
} from "react";

type Overmind = {
  market: string;

  quantumScore: number;

  futureProbability: number;

  manipulationRisk: number;

  aiPrediction:
    | "MEGA LONG"
    | "MEGA SHORT"
    | "SIDEWAYS";

  confidence: number;

  neuralSync: number;
};

export default function AIQuantumOvermind() {
  const [rows, setRows] =
    useState<
      Overmind[]
    >([]);

  useEffect(() => {
    const markets = [
      "BTC",
      "ETH",
      "SOL",
      "XRP",
      "DOGE",
      "SEI",
      "ONDO",
      "PEPE",
    ];

    const generate =
      () => {
        const next: Overmind[] =
          markets.map(
            (market) => {
              const quantumScore =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const futureProbability =
                Math.floor(
                  40 +
                    Math.random() *
                      60
                );

              const manipulationRisk =
                Math.floor(
                  Math.random() *
                    100
                );

              const neuralSync =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              let aiPrediction:
                | "MEGA LONG"
                | "MEGA SHORT"
                | "SIDEWAYS" =
                "SIDEWAYS";

              if (
                quantumScore >=
                80
              ) {
                aiPrediction =
                  "MEGA LONG";
              } else if (
                manipulationRisk >=
                70
              ) {
                aiPrediction =
                  "MEGA SHORT";
              }

              return {
                market,

                quantumScore,

                futureProbability,

                manipulationRisk,

                aiPrediction,

                confidence:
                  Math.floor(
                    70 +
                      Math.random() *
                        30
                  ),

                neuralSync,
              };
            }
          );

        setRows(next);
      };

    generate();

    const interval =
      setInterval(
        generate,
        2100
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
          top-[-150px]
          right-[-150px]
          w-[420px]
          h-[420px]
          rounded-full
          bg-purple-500/10
          blur-3xl
        "
      />

      <div className="relative z-10">
        <div
          className="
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
              QUANTUM OVERMIND
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              MULTI-TIMELINE MARKET PREDICTION AI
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
            TIMELINE ACTIVE
          </div>
        </div>

        <div className="space-y-4">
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
                    flex-col
                    xl:flex-row
                    xl:items-center
                    justify-between
                    gap-5
                  "
                >
                  <div>
                    <div
                      className="
                        text-3xl
                        font-black
                      "
                    >
                      {
                        row.market
                      }
                    </div>

                    <div
                      className="
                        text-zinc-500
                        mt-2
                      "
                    >
                      QUANTUM SCORE:
                      {" "}
                      {
                        row.quantumScore
                      }
                    </div>
                  </div>

                  <div
                    className="
                      flex
                      items-center
                      gap-6
                    "
                  >
                    <Metric
                      title="FUTURE"
                      value={`${row.futureProbability}%`}
                      color="text-cyan-400"
                    />

                    <Metric
                      title="SYNC"
                      value={`${row.neuralSync}%`}
                      color="text-green-400"
                    />

                    <Metric
                      title="CONF"
                      value={`${row.confidence}%`}
                      color="text-yellow-400"
                    />

                    <div
                      className={`
                        px-5
                        py-3
                        rounded-2xl
                        font-black
                        ${
                          row.aiPrediction ===
                          "MEGA LONG"
                            ? "bg-green-500 text-black"
                            : row.aiPrediction ===
                                "MEGA SHORT"
                              ? "bg-red-500 text-white"
                              : "bg-zinc-700 text-white"
                        }
                      `}
                    >
                      {
                        row.aiPrediction
                      }
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-5">
                  <ProgressBar
                    title="MANIPULATION RISK"
                    value={
                      row.manipulationRisk
                    }
                    color="bg-red-400"
                  />

                  <ProgressBar
                    title="TIMELINE CONTROL"
                    value={
                      row.quantumScore
                    }
                    color="bg-purple-400"
                  />
                </div>
              </div>
            )
          )}
        </div>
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
  value: string;
  color: string;
}) {
  return (
    <div>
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
        className={`
          text-2xl
          font-black
          ${color}
        `}
      >
        {value}
      </div>
    </div>
  );
}

function ProgressBar({
  title,
  value,
  color,
}: {
  title: string;
  value: number;
  color: string;
}) {
  return (
    <div>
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