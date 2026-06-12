"use client";

import {
  useEffect,
  useState,
} from "react";

type TransferRow = {
  market: string;

  upbitProfit: number;

  transferReady: number;

  futuresRisk: number;

  safeReserve: number;

  aiDecision: number;

  state:
    | "HOLD"
    | "TRANSFER"
    | "BLOCK";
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

export default function AITransferCore() {
  const [rows, setRows] =
    useState<
      TransferRow[]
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
          TransferRow[] =
          markets.map(
            (
              market
            ) => {
              const upbitProfit =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const transferReady =
                Math.floor(
                  20 +
                    Math.random() *
                      80
                );

              const futuresRisk =
                Math.floor(
                  10 +
                    Math.random() *
                      70
                );

              const safeReserve =
                Math.floor(
                  40 +
                    Math.random() *
                      60
                );

              const aiDecision =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              let state:
                | "HOLD"
                | "TRANSFER"
                | "BLOCK" =
                "HOLD";

              if (
                futuresRisk >=
                60
              ) {
                state =
                  "BLOCK";
              } else if (
                transferReady >=
                75
              ) {
                state =
                  "TRANSFER";
              }

              return {
                market,

                upbitProfit,

                transferReady,

                futuresRisk,

                safeReserve,

                aiDecision,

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
        1800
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
          left-[-500px]
          top-[-500px]
          w-[1000px]
          h-[1000px]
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
              TRANSFER CORE
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              UPBIT → BINANCE SAFE AI
            </div>

          </div>

          <div
            className="
              px-6
              py-3
              rounded-2xl
              bg-blue-500
              text-white
              font-black
            "
          >
            SAFE TRANSFER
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
                      SAFE FUTURES ALLOCATION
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
                      title="UPBIT"
                      value={`${row.upbitProfit}%`}
                      color="text-emerald-400"
                    />

                    <Metric
                      title="READY"
                      value={`${row.transferReady}%`}
                      color="text-blue-400"
                    />

                    <Metric
                      title="RISK"
                      value={`${row.futuresRisk}%`}
                      color="text-red-400"
                    />

                    <Metric
                      title="SAFE"
                      value={`${row.safeReserve}%`}
                      color="text-yellow-400"
                    />

                    <Metric
                      title="AI"
                      value={`${row.aiDecision}%`}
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
                          "BLOCK"
                            ? "bg-red-500 text-white"
                            : row.state ===
                                "TRANSFER"
                              ? "bg-blue-500 text-white"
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
                        bg-blue-400
                      "
                      style={{
                        width: `${row.transferReady}%`,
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