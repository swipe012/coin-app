"use client";

import {
  useEffect,
  useState,
} from "react";

type Fabric = {
  market: string;

  realityShift: number;

  liquidityWarp: number;

  sentimentControl: number;

  futureBias:
    | "ASCENSION"
    | "COLLAPSE"
    | "STABLE";

  distortion: number;

  aiDominance: number;
};

export default function AIRealityFabric() {
  const [rows, setRows] =
    useState<Fabric[]>(
      []
    );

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
        const next: Fabric[] =
          markets.map(
            (market) => {
              const realityShift =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const liquidityWarp =
                Math.floor(
                  40 +
                    Math.random() *
                      60
                );

              const sentimentControl =
                Math.floor(
                  30 +
                    Math.random() *
                      70
                );

              const distortion =
                Math.floor(
                  Math.random() *
                    100
                );

              const aiDominance =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              let futureBias:
                | "ASCENSION"
                | "COLLAPSE"
                | "STABLE" =
                "STABLE";

              if (
                realityShift >=
                80
              ) {
                futureBias =
                  "ASCENSION";
              } else if (
                distortion >=
                70
              ) {
                futureBias =
                  "COLLAPSE";
              }

              return {
                market,

                realityShift,

                liquidityWarp,

                sentimentControl,

                futureBias,

                distortion,

                aiDominance,
              };
            }
          );

        setRows(next);
      };

    generate();

    const interval =
      setInterval(
        generate,
        1900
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
          top-[-120px]
          left-[-120px]
          w-[420px]
          h-[420px]
          rounded-full
          bg-pink-500/10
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
              REALITY FABRIC
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              MARKET REALITY DISTORTION ENGINE
            </div>
          </div>

          <div
            className="
              px-5
              py-3
              rounded-2xl
              bg-pink-500
              text-white
              font-black
            "
          >
            FABRIC ONLINE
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
                      AI DOMINANCE:
                      {" "}
                      {
                        row.aiDominance
                      }
                      %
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
                      title="SHIFT"
                      value={`${row.realityShift}%`}
                      color="text-pink-400"
                    />

                    <Metric
                      title="WARP"
                      value={`${row.liquidityWarp}%`}
                      color="text-cyan-400"
                    />

                    <Metric
                      title="CONTROL"
                      value={`${row.sentimentControl}%`}
                      color="text-yellow-400"
                    />

                    <div
                      className={`
                        px-5
                        py-3
                        rounded-2xl
                        font-black
                        ${
                          row.futureBias ===
                          "ASCENSION"
                            ? "bg-green-500 text-black"
                            : row.futureBias ===
                                "COLLAPSE"
                              ? "bg-red-500 text-white"
                              : "bg-zinc-700 text-white"
                        }
                      `}
                    >
                      {
                        row.futureBias
                      }
                    </div>
                  </div>
                </div>

                <div className="mt-5">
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
                      REALITY DISTORTION
                    </div>

                    <div className="font-black">
                      {
                        row.distortion
                      }
                      %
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
                      className="
                        h-full
                        bg-pink-400
                      "
                      style={{
                        width: `${row.distortion}%`,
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