"use client";

import {
  useEffect,
  useState,
} from "react";

type SyncData = {
  engine: string;

  syncRate: number;

  predictionAccuracy: number;

  realMarketMatch: number;

  distortion: number;

  mode:
    | "SYNCED"
    | "UNSTABLE"
    | "DESYNC";

  action:
    | "LONG"
    | "SHORT";
};

export default function AIRealitySync() {
  const [rows, setRows] =
    useState<
      SyncData[]
    >([]);

  useEffect(() => {
    const engines = [
      "MARKET CORE",
      "QUANTUM AI",
      "SMART FLOW",
      "DARK POOL",
      "WHALE MIRROR",
      "TREND MATRIX",
      "LIQ ENGINE",
      "INSTITUTIONAL AI",
    ];

    const generate =
      () => {
        const next: SyncData[] =
          engines.map(
            (
              engine
            ) => {
              const syncRate =
                Math.floor(
                  45 +
                    Math.random() *
                      55
                );

              const predictionAccuracy =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const realMarketMatch =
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

              let mode:
                | "SYNCED"
                | "UNSTABLE"
                | "DESYNC" =
                "SYNCED";

              if (
                distortion >=
                70
              ) {
                mode =
                  "DESYNC";
              } else if (
                distortion >=
                45
              ) {
                mode =
                  "UNSTABLE";
              }

              return {
                engine,

                syncRate,

                predictionAccuracy,

                realMarketMatch,

                distortion,

                mode,

                action:
                  Math.random() >
                  0.5
                    ? "LONG"
                    : "SHORT",
              };
            }
          );

        next.sort(
          (a, b) =>
            b.syncRate -
            a.syncRate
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
          top-[-160px]
          left-[-160px]
          w-[400px]
          h-[400px]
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
            REALITY SYNC
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            AI ↔ REAL MARKET SYNCHRONIZATION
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
          LIVE SYNC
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
                        row.action ===
                        "LONG"
                          ? "text-green-400"
                          : "text-red-400"
                      }
                    `}
                  >
                    {
                      row.action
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
                      row.mode ===
                      "SYNCED"
                        ? "bg-green-500 text-black"
                        : row.mode ===
                            "UNSTABLE"
                          ? "bg-yellow-400 text-black"
                          : "bg-red-500 text-white"
                    }
                  `}
                >
                  {row.mode}
                </div>
              </div>

              <Metric
                title="SYNC RATE"
                value={
                  row.syncRate
                }
                color="bg-cyan-400"
              />

              <Metric
                title="PREDICTION"
                value={
                  row.predictionAccuracy
                }
                color="bg-green-400"
              />

              <Metric
                title="MARKET MATCH"
                value={
                  row.realMarketMatch
                }
                color="bg-blue-400"
              />

              <Metric
                title="DISTORTION"
                value={
                  row.distortion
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