"use client";

import {
  useEffect,
  useState,
} from "react";

type Transcendence = {
  market: string;

  transcendence: number;

  singularity: number;

  aiControl: number;

  liquidityDomination: number;

  extinctionRisk: number;

  mode:
    | "TRANSCEND"
    | "GODLIKE"
    | "OMEGA";

  signal:
    | "LONG"
    | "SHORT";
};

export default function AIRealityTranscendence() {
  const [rows, setRows] =
    useState<
      Transcendence[]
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
        const next: Transcendence[] =
          markets.map(
            (market) => {
              const transcendence =
                Math.floor(
                  75 +
                    Math.random() *
                      25
                );

              const singularity =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              const aiControl =
                Math.floor(
                  70 +
                    Math.random() *
                      30
                );

              const liquidityDomination =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const extinctionRisk =
                Math.floor(
                  20 +
                    Math.random() *
                      80
                );

              let mode:
                | "TRANSCEND"
                | "GODLIKE"
                | "OMEGA" =
                "TRANSCEND";

              if (
                transcendence >=
                97
              ) {
                mode =
                  "OMEGA";
              } else if (
                singularity >=
                92
              ) {
                mode =
                  "GODLIKE";
              }

              return {
                market,

                transcendence,

                singularity,

                aiControl,

                liquidityDomination,

                extinctionRisk,

                mode,

                signal:
                  aiControl >=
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
        850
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
          left-[-250px]
          bottom-[-250px]
          w-[700px]
          h-[700px]
          rounded-full
          bg-cyan-500/10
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
              REALITY TRANSCENDENCE
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              FINAL QUANTUM ASCENSION ENGINE
            </div>
          </div>

          <div
            className="
              px-6
              py-3
              rounded-2xl
              bg-cyan-500
              text-black
              font-black
            "
          >
            ASCENSION ONLINE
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
                      title="TRANSCEND"
                      value={`${row.transcendence}%`}
                      color="text-cyan-400"
                    />

                    <Metric
                      title="SINGULAR"
                      value={`${row.singularity}%`}
                      color="text-fuchsia-400"
                    />

                    <Metric
                      title="CONTROL"
                      value={`${row.aiControl}%`}
                      color="text-green-400"
                    />

                    <Metric
                      title="DOMINATION"
                      value={`${row.liquidityDomination}%`}
                      color="text-yellow-400"
                    />

                    <Metric
                      title="RISK"
                      value={`${row.extinctionRisk}%`}
                      color="text-red-400"
                    />

                    <div
                      className={`
                        px-5
                        py-3
                        rounded-2xl
                        font-black
                        ${
                          row.mode ===
                          "OMEGA"
                            ? "bg-red-500 text-white"
                            : row.mode ===
                                "GODLIKE"
                              ? "bg-purple-500 text-white"
                              : "bg-cyan-500 text-black"
                        }
                      `}
                    >
                      {
                        row.mode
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
                        bg-cyan-400
                      "
                      style={{
                        width: `${row.transcendence}%`,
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