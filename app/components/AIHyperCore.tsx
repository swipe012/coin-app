"use client";

import {
  useEffect,
  useState,
} from "react";

type HyperCore = {
  market: string;

  hyperLevel: number;

  neuralSync: number;

  liquidityControl: number;

  futureVision: number;

  marketDestruction: number;

  protocol:
    | "HYPER"
    | "INFINITE"
    | "ABSOLUTE";

  signal:
    | "LONG"
    | "SHORT";
};

export default function AIHyperCore() {
  const [rows, setRows] =
    useState<
      HyperCore[]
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
        const next: HyperCore[] =
          markets.map(
            (market) => {
              const hyperLevel =
                Math.floor(
                  75 +
                    Math.random() *
                      25
                );

              const neuralSync =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              const liquidityControl =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const futureVision =
                Math.floor(
                  70 +
                    Math.random() *
                      30
                );

              const marketDestruction =
                Math.floor(
                  20 +
                    Math.random() *
                      80
                );

              let protocol:
                | "HYPER"
                | "INFINITE"
                | "ABSOLUTE" =
                "HYPER";

              if (
                hyperLevel >=
                97
              ) {
                protocol =
                  "ABSOLUTE";
              } else if (
                futureVision >=
                92
              ) {
                protocol =
                  "INFINITE";
              }

              return {
                market,

                hyperLevel,

                neuralSync,

                liquidityControl,

                futureVision,

                marketDestruction,

                protocol,

                signal:
                  neuralSync >=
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
        700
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
          top-[-250px]
          right-[-250px]
          w-[700px]
          h-[700px]
          rounded-full
          bg-sky-500/10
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
              AI HYPER CORE
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              SUPREME MARKET DOMINATION ENGINE
            </div>
          </div>

          <div
            className="
              px-6
              py-3
              rounded-2xl
              bg-sky-500
              text-black
              font-black
            "
          >
            HYPER ACTIVE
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
                      title="HYPER"
                      value={`${row.hyperLevel}%`}
                      color="text-sky-400"
                    />

                    <Metric
                      title="SYNC"
                      value={`${row.neuralSync}%`}
                      color="text-cyan-400"
                    />

                    <Metric
                      title="CONTROL"
                      value={`${row.liquidityControl}%`}
                      color="text-yellow-400"
                    />

                    <Metric
                      title="VISION"
                      value={`${row.futureVision}%`}
                      color="text-green-400"
                    />

                    <Metric
                      title="DESTROY"
                      value={`${row.marketDestruction}%`}
                      color="text-red-400"
                    />

                    <div
                      className={`
                        px-5
                        py-3
                        rounded-2xl
                        font-black
                        ${
                          row.protocol ===
                          "ABSOLUTE"
                            ? "bg-red-500 text-white"
                            : row.protocol ===
                                "INFINITE"
                              ? "bg-purple-500 text-white"
                              : "bg-sky-500 text-black"
                        }
                      `}
                    >
                      {
                        row.protocol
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
                        bg-sky-400
                      "
                      style={{
                        width: `${row.hyperLevel}%`,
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