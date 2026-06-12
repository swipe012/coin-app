"use client";

import {
  useEffect,
  useState,
} from "react";

type Hedge = {
  market: string;

  longExposure: number;

  shortExposure: number;

  hedgeRatio: number;

  volatility: number;

  liquidationRisk: number;

  mode:
    | "FULL HEDGE"
    | "PARTIAL HEDGE"
    | "OPEN RISK";
};

export default function AIHedgeMatrix() {
  const [rows, setRows] =
    useState<Hedge[]>(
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
        const next: Hedge[] =
          markets.map(
            (market) => {
              const longExposure =
                Math.floor(
                  100 +
                    Math.random() *
                      4000
                );

              const shortExposure =
                Math.floor(
                  100 +
                    Math.random() *
                      4000
                );

              const hedgeRatio =
                Math.floor(
                  (Math.min(
                    longExposure,
                    shortExposure
                  ) /
                    Math.max(
                      longExposure,
                      shortExposure
                    )) *
                    100
                );

              const volatility =
                Math.floor(
                  20 +
                    Math.random() *
                      80
                );

              const liquidationRisk =
                Math.floor(
                  Math.random() *
                    100
                );

              let mode:
                | "FULL HEDGE"
                | "PARTIAL HEDGE"
                | "OPEN RISK" =
                "OPEN RISK";

              if (
                hedgeRatio >=
                80
              ) {
                mode =
                  "FULL HEDGE";
              } else if (
                hedgeRatio >=
                45
              ) {
                mode =
                  "PARTIAL HEDGE";
              }

              return {
                market,

                longExposure,

                shortExposure,

                hedgeRatio,

                volatility,

                liquidationRisk,

                mode,
              };
            }
          );

        setRows(next);
      };

    generate();

    const interval =
      setInterval(
        generate,
        2500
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
          bottom-[-120px]
          left-[-120px]
          w-[350px]
          h-[350px]
          rounded-full
          bg-blue-500/10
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
              HEDGE MATRIX
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              AI LIQUIDATION DEFENSE ENGINE
            </div>
          </div>

          <div
            className="
              px-5
              py-3
              rounded-2xl
              bg-blue-400
              text-black
              font-black
            "
          >
            AUTO HEDGE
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
                      HEDGE RATIO{" "}
                      {
                        row.hedgeRatio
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
                    <div>
                      <div
                        className="
                          text-sm
                          text-zinc-500
                          font-bold
                        "
                      >
                        LONG
                      </div>

                      <div
                        className="
                          text-2xl
                          font-black
                          text-green-400
                        "
                      >
                        {row.longExposure.toLocaleString()}
                      </div>
                    </div>

                    <div>
                      <div
                        className="
                          text-sm
                          text-zinc-500
                          font-bold
                        "
                      >
                        SHORT
                      </div>

                      <div
                        className="
                          text-2xl
                          font-black
                          text-red-400
                        "
                      >
                        {row.shortExposure.toLocaleString()}
                      </div>
                    </div>

                    <div
                      className={`
                        px-5
                        py-3
                        rounded-2xl
                        font-black
                        ${
                          row.mode ===
                          "FULL HEDGE"
                            ? "bg-green-500 text-black"
                            : row.mode ===
                                "PARTIAL HEDGE"
                              ? "bg-yellow-500 text-black"
                              : "bg-red-500 text-white"
                        }
                      `}
                    >
                      {row.mode}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-5">
                  <MetricBar
                    title="VOLATILITY"
                    value={
                      row.volatility
                    }
                    color="bg-yellow-400"
                  />

                  <MetricBar
                    title="LIQUIDATION RISK"
                    value={
                      row.liquidationRisk
                    }
                    color="bg-red-400"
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

function MetricBar({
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