"use client";

import {
  useEffect,
  useState,
} from "react";

type Transfer = {
  id: number;

  from:
    | "UPBIT"
    | "BINANCE";

  to:
    | "UPBIT"
    | "BINANCE";

  amount: number;

  status:
    | "PENDING"
    | "PROCESSING"
    | "COMPLETED";

  risk: number;

  reason: string;
};

export default function AITransferBridge() {
  const [rows, setRows] =
    useState<
      Transfer[]
    >([]);

  useEffect(() => {
    const reasons = [
      "SAFE PROFIT LOCK",
      "RISK REDUCTION",
      "FUTURES RECHARGE",
      "VOLATILITY DEFENSE",
      "AI REBALANCING",
      "CAPITAL PROTECTION",
    ];

    const generate =
      () => {
        const next: Transfer[] =
          Array.from({
            length: 6,
          }).map(
            (_, index) => {
              const risk =
                Math.floor(
                  Math.random() *
                    100
                );

              let status:
                | "PENDING"
                | "PROCESSING"
                | "COMPLETED" =
                "PENDING";

              if (
                risk >= 70
              ) {
                status =
                  "PROCESSING";
              }

              if (
                risk <= 35
              ) {
                status =
                  "COMPLETED";
              }

              const from:
                | "UPBIT"
                | "BINANCE" =
                Math.random() >
                0.5
                  ? "UPBIT"
                  : "BINANCE";

              const to:
                | "UPBIT"
                | "BINANCE" =
                from ===
                "UPBIT"
                  ? "BINANCE"
                  : "UPBIT";

              return {
                id:
                  Date.now() +
                  index,

                from,

                to,

                amount:
                  Math.floor(
                    50 +
                      Math.random() *
                        3000
                  ),

                status,

                risk,

                reason:
                  reasons[
                    Math.floor(
                      Math.random() *
                        reasons.length
                    )
                  ],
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
          top-[-150px]
          right-[-150px]
          w-[400px]
          h-[400px]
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
              TRANSFER BRIDGE
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              AI CAPITAL MOVEMENT ENGINE
            </div>
          </div>

          <div
            className="
              px-5
              py-3
              rounded-2xl
              bg-cyan-400
              text-black
              font-black
            "
          >
            AUTO REBALANCING
          </div>
        </div>

        <div className="space-y-4">
          {rows.map(
            (row) => (
              <div
                key={row.id}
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
                        text-2xl
                        font-black
                      "
                    >
                      {row.from}
                      {" → "}
                      {row.to}
                    </div>

                    <div
                      className="
                        text-zinc-500
                        mt-2
                      "
                    >
                      {
                        row.reason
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
                    <div>
                      <div
                        className="
                          text-sm
                          text-zinc-500
                          font-bold
                        "
                      >
                        AMOUNT
                      </div>

                      <div
                        className="
                          text-2xl
                          font-black
                        "
                      >
                        {row.amount.toLocaleString()}{" "}
                        USDT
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
                        RISK
                      </div>

                      <div
                        className="
                          text-2xl
                          font-black
                        "
                      >
                        {row.risk}%
                      </div>
                    </div>

                    <div
                      className={`
                        px-4
                        py-3
                        rounded-2xl
                        font-black
                        ${
                          row.status ===
                          "COMPLETED"
                            ? "bg-green-500 text-black"
                            : row.status ===
                                "PROCESSING"
                              ? "bg-yellow-500 text-black"
                              : "bg-red-500 text-white"
                        }
                      `}
                    >
                      {
                        row.status
                      }
                    </div>
                  </div>
                </div>

                <div
                  className="
                    mt-5
                    h-3
                    rounded-full
                    bg-zinc-800
                    overflow-hidden
                  "
                >
                  <div
                    className={`
                      h-full
                      ${
                        row.status ===
                        "COMPLETED"
                          ? "bg-green-400"
                          : row.status ===
                              "PROCESSING"
                            ? "bg-yellow-400"
                            : "bg-red-400"
                      }
                    `}
                    style={{
                      width: `${Math.max(
                        15,
                        row.risk
                      )}%`,
                    }}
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