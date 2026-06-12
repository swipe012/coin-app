"use client";

import {
  useEffect,
  useState,
} from "react";

type Hyper = {
  market: string;

  hyperVision: number;

  aiPressure: number;

  trendLock: number;

  volatility: number;

  domination: number;

  status:
    | "SCAN"
    | "CONTROL"
    | "ANNIHILATE";
};

export default function AIHyperMonitor() {
  const [rows, setRows] =
    useState<
      Hyper[]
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
        const next: Hyper[] =
          markets.map(
            (market) => {
              const hyperVision =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              const aiPressure =
                Math.floor(
                  40 +
                    Math.random() *
                      60
                );

              const trendLock =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const volatility =
                Math.floor(
                  20 +
                    Math.random() *
                      80
                );

              const domination =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              let status:
                | "SCAN"
                | "CONTROL"
                | "ANNIHILATE" =
                "SCAN";

              if (
                domination >=
                95
              ) {
                status =
                  "ANNIHILATE";
              } else if (
                hyperVision >=
                85
              ) {
                status =
                  "CONTROL";
              }

              return {
                market,

                hyperVision,

                aiPressure,

                trendLock,

                volatility,

                domination,

                status,
              };
            }
          );

        setRows(next);
      };

    generate();

    const interval =
      setInterval(
        generate,
        600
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
          left-[-240px]
          bottom-[-240px]
          w-[650px]
          h-[650px]
          rounded-full
          bg-emerald-500/10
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
              HYPER MONITOR
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              REALTIME MARKET DOMINATION AI
            </div>
          </div>

          <div
            className="
              px-6
              py-3
              rounded-2xl
              bg-emerald-500
              text-black
              font-black
            "
          >
            FULL ACTIVE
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
                      AI MARKET ANALYZING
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
                      title="VISION"
                      value={`${row.hyperVision}%`}
                      color="text-emerald-400"
                    />

                    <Metric
                      title="PRESSURE"
                      value={`${row.aiPressure}%`}
                      color="text-red-400"
                    />

                    <Metric
                      title="TREND"
                      value={`${row.trendLock}%`}
                      color="text-cyan-400"
                    />

                    <Metric
                      title="VOL"
                      value={`${row.volatility}%`}
                      color="text-yellow-400"
                    />

                    <Metric
                      title="DOM"
                      value={`${row.domination}%`}
                      color="text-purple-400"
                    />

                    <div
                      className={`
                        px-5
                        py-3
                        rounded-2xl
                        font-black
                        ${
                          row.status ===
                          "ANNIHILATE"
                            ? "bg-red-500 text-white"
                            : row.status ===
                                "CONTROL"
                              ? "bg-emerald-500 text-black"
                              : "bg-cyan-500 text-black"
                        }
                      `}
                    >
                      {
                        row.status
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
                        bg-emerald-400
                      "
                      style={{
                        width: `${row.hyperVision}%`,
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