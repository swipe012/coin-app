"use client";

import {
  useEffect,
  useState,
} from "react";

type Supremacy = {
  market: string;

  supremacy: number;

  neuralControl: number;

  domination: number;

  prediction: number;

  annihilation: number;

  phase:
    | "SUPREME"
    | "ASCENDED"
    | "FINALITY";

  signal:
    | "LONG"
    | "SHORT";
};

export default function AIQuantumSupremacy() {
  const [rows, setRows] =
    useState<
      Supremacy[]
    >([]);

  useEffect(() => {
    const markets = [
      "BTC",
      "ETH",
      "SOL",
      "XRP",
      "DOGE",
      "SEI",
      "PEPE",
      "ONDO",
    ];

    const generate =
      () => {
        const next: Supremacy[] =
          markets.map(
            (market) => {
              const supremacy =
                Math.floor(
                  75 +
                    Math.random() *
                      25
                );

              const neuralControl =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              const domination =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const prediction =
                Math.floor(
                  70 +
                    Math.random() *
                      30
                );

              const annihilation =
                Math.floor(
                  20 +
                    Math.random() *
                      80
                );

              let phase:
                | "SUPREME"
                | "ASCENDED"
                | "FINALITY" =
                "SUPREME";

              if (
                supremacy >=
                97
              ) {
                phase =
                  "FINALITY";
              } else if (
                prediction >=
                92
              ) {
                phase =
                  "ASCENDED";
              }

              return {
                market,

                supremacy,

                neuralControl,

                domination,

                prediction,

                annihilation,

                phase,

                signal:
                  neuralControl >=
                  85
                    ? "LONG"
                    : "SHORT",
              };
            }
          );

        setRows(next);
      };

    generate();

    const interval =
      setInterval(
        generate,
        800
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
        rounded-[42px]
        border
        border-zinc-800
        bg-zinc-950/80
        backdrop-blur-3xl
        p-6
      "
    >
      <div
        className="
          absolute
          right-[-250px]
          bottom-[-250px]
          w-[700px]
          h-[700px]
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
              QUANTUM SUPREMACY
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              ABSOLUTE DOMINATION AI
            </div>
          </div>

          <div
            className="
              px-6
              py-3
              rounded-2xl
              bg-purple-500
              text-white
              font-black
            "
          >
            SUPREMACY ONLINE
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
                      SIGNAL:
                      {" "}
                      {
                        row.signal
                      }
                    </div>
                  </div>

                  <div
                    className="
                      flex
                      items-center
                      gap-6
                      flex-wrap
                    "
                  >
                    <Metric
                      title="SUPREMACY"
                      value={`${row.supremacy}%`}
                      color="text-purple-400"
                    />

                    <Metric
                      title="CONTROL"
                      value={`${row.neuralControl}%`}
                      color="text-cyan-400"
                    />

                    <Metric
                      title="DOMINATION"
                      value={`${row.domination}%`}
                      color="text-yellow-400"
                    />

                    <Metric
                      title="PREDICT"
                      value={`${row.prediction}%`}
                      color="text-green-400"
                    />

                    <Metric
                      title="ANNIHILATE"
                      value={`${row.annihilation}%`}
                      color="text-red-400"
                    />

                    <div
                      className={`
                        px-5
                        py-3
                        rounded-2xl
                        font-black
                        ${
                          row.phase ===
                          "FINALITY"
                            ? "bg-red-500 text-white"
                            : row.phase ===
                                "ASCENDED"
                              ? "bg-fuchsia-500 text-white"
                              : "bg-purple-500 text-white"
                        }
                      `}
                    >
                      {
                        row.phase
                      }
                    </div>
                  </div>
                </div>

                <div className="mt-5">
                  <div
                    className="
                      h-3
                      rounded-full
                      overflow-hidden
                      bg-zinc-800
                    "
                  >
                    <div
                      className="
                        h-full
                        bg-purple-400
                      "
                      style={{
                        width: `${row.supremacy}%`,
                      }}
                    />
                  </div>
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