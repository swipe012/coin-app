"use client";

import {
  useEffect,
  useState,
} from "react";

type EngineRow = {
  market: string;

  websocket: number;

  latency: number;

  realtime: number;

  execution: number;

  sync: number;

  state:
    | "LIVE"
    | "BOOST"
    | "CRITICAL";
};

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
          text-xs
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

export default function AIRealTimeEngine() {
  const [rows, setRows] =
    useState<
      EngineRow[]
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
        const next:
          EngineRow[] =
          markets.map(
            (
              market
            ) => {
              const websocket =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              const latency =
                Math.floor(
                  1 +
                    Math.random() *
                      30
                );

              const realtime =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              const execution =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const sync =
                Math.floor(
                  60 +
                    Math.random() *
                      40
                );

              let state:
                | "LIVE"
                | "BOOST"
                | "CRITICAL" =
                "LIVE";

              if (
                latency >=
                25
              ) {
                state =
                  "CRITICAL";
              } else if (
                realtime >=
                90
              ) {
                state =
                  "BOOST";
              }

              return {
                market,

                websocket,

                latency,

                realtime,

                execution,

                sync,

                state,
              };
            }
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
          right-[-500px]
          bottom-[-500px]
          w-[1000px]
          h-[1000px]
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
              REALTIME ENGINE
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              WEBSOCKET EXECUTION AI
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
            LIVE STREAM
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
                      REALTIME AI ENGINE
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
                      title="SOCKET"
                      value={`${row.websocket}%`}
                      color="text-cyan-400"
                    />

                    <Metric
                      title="LATENCY"
                      value={`${row.latency}ms`}
                      color="text-red-400"
                    />

                    <Metric
                      title="LIVE"
                      value={`${row.realtime}%`}
                      color="text-emerald-400"
                    />

                    <Metric
                      title="EXEC"
                      value={`${row.execution}%`}
                      color="text-yellow-400"
                    />

                    <Metric
                      title="SYNC"
                      value={`${row.sync}%`}
                      color="text-violet-400"
                    />

                    <div
                      className={`
                        px-5
                        py-3
                        rounded-2xl
                        font-black
                        ${
                          row.state ===
                          "CRITICAL"
                            ? "bg-red-500 text-white"
                            : row.state ===
                                "BOOST"
                              ? "bg-cyan-500 text-black"
                              : "bg-zinc-700 text-white"
                        }
                      `}
                    >
                      {
                        row.state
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
                        width: `${row.realtime}%`,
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