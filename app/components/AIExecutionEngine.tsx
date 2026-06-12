"use client";

import {
  useEffect,
  useState,
} from "react";

type Execution = {
  market: string;

  strategy: string;

  latency: number;

  slippage: number;

  executionRate: number;

  status:
    | "ACTIVE"
    | "PENDING"
    | "EXECUTING";
};

export default function AIExecutionEngine() {
  const [
    executions,
    setExecutions,
  ] = useState<
    Execution[]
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

    const strategies = [
      "SCALPING",
      "TREND AI",
      "BREAKOUT",
      "HFT MODE",
      "MOMENTUM",
      "MEAN REVERSION",
    ];

    const statuses: (
      | "ACTIVE"
      | "PENDING"
      | "EXECUTING"
    )[] = [
      "ACTIVE",
      "PENDING",
      "EXECUTING",
    ];

    const generate =
      () => {
        const next: Execution[] =
          Array.from({
            length: 8,
          }).map(() => ({
            market:
              markets[
                Math.floor(
                  Math.random() *
                    markets.length
                )
              ],

            strategy:
              strategies[
                Math.floor(
                  Math.random() *
                    strategies.length
                )
              ],

            latency:
              Number(
                (
                  3 +
                  Math.random() *
                    27
                ).toFixed(1)
              ),

            slippage:
              Number(
                (
                  Math.random() *
                  0.2
                ).toFixed(3)
              ),

            executionRate:
              Math.floor(
                70 +
                  Math.random() *
                    30
              ),

            status:
              statuses[
                Math.floor(
                  Math.random() *
                    statuses.length
                )
              ],
          }));

        setExecutions(
          next
        );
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
        rounded-[40px]
        border
        border-zinc-800
        bg-zinc-900/80
        backdrop-blur-2xl
        p-6
      "
    >
      {/* glow */}

      <div
        className="
          absolute
          top-[-120px]
          left-[-120px]
          w-[320px]
          h-[320px]
          rounded-full
          bg-emerald-500/10
          blur-3xl
        "
      />

      {/* header */}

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
              text-4xl
              font-black
            "
          >
            EXECUTION ENGINE
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            ULTRA LOW LATENCY
            AI EXECUTION CORE
          </div>
        </div>

        <div
          className="
            px-5
            py-3
            rounded-2xl
            bg-emerald-500
            text-black
            font-black
          "
        >
          EXECUTION LIVE
        </div>
      </div>

      {/* cards */}

      <div
        className="
          relative
          z-10
          grid
          grid-cols-1
          md:grid-cols-2
          xl:grid-cols-4
          gap-5
        "
      >
        {executions.map(
          (
            item,
            index
          ) => (
            <div
              key={index}
              className="
                rounded-3xl
                border
                border-zinc-800
                bg-black/20
                p-5
              "
            >
              <div
                className="
                  flex
                  items-center
                  justify-between
                "
              >
                <div
                  className="
                    text-3xl
                    font-black
                  "
                >
                  {
                    item.market
                  }
                </div>

                <div
                  className={`
                    px-3
                    py-1
                    rounded-xl
                    text-xs
                    font-black
                    ${
                      item.status ===
                      "ACTIVE"
                        ? "bg-green-500 text-black"
                        : item.status ===
                            "EXECUTING"
                          ? "bg-blue-500 text-white"
                          : "bg-yellow-500 text-black"
                    }
                  `}
                >
                  {
                    item.status
                  }
                </div>
              </div>

              <div className="mt-5">
                <div
                  className="
                    text-zinc-500
                    text-sm
                  "
                >
                  STRATEGY
                </div>

                <div
                  className="
                    text-2xl
                    font-black
                    mt-2
                  "
                >
                  {
                    item.strategy
                  }
                </div>
              </div>

              <div className="mt-5">
                <div
                  className="
                    flex
                    items-center
                    justify-between
                  "
                >
                  <div
                    className="
                      text-zinc-400
                      font-bold
                    "
                  >
                    LATENCY
                  </div>

                  <div
                    className="
                      text-cyan-400
                      text-xl
                      font-black
                    "
                  >
                    {
                      item.latency
                    }
                    ms
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <div
                  className="
                    flex
                    items-center
                    justify-between
                  "
                >
                  <div
                    className="
                      text-zinc-400
                      font-bold
                    "
                  >
                    SLIPPAGE
                  </div>

                  <div
                    className="
                      text-red-400
                      text-xl
                      font-black
                    "
                  >
                    {
                      item.slippage
                    }
                    %
                  </div>
                </div>
              </div>

              {/* execution */}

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
                      text-zinc-400
                      font-bold
                    "
                  >
                    EXECUTION RATE
                  </div>

                  <div
                    className="
                      font-black
                    "
                  >
                    {
                      item.executionRate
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
                      bg-emerald-500
                    "
                    style={{
                      width: `${item.executionRate}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          )
        )}
      </div>

      {/* footer */}

      <div
        className="
          relative
          z-10
          mt-6
          rounded-3xl
          border
          border-zinc-800
          bg-black/20
          p-5
          flex
          items-center
          justify-between
          flex-wrap
          gap-4
        "
      >
        <div>
          <div
            className="
              text-zinc-500
              text-sm
            "
          >
            CORE STATUS
          </div>

          <div
            className="
              text-2xl
              font-black
              mt-2
            "
          >
            SMART EXECUTION ACTIVE
          </div>
        </div>

        <button
          className="
            px-8
            py-4
            rounded-2xl
            bg-emerald-500
            text-black
            font-black
            hover:scale-105
            transition-all
          "
        >
          OPEN EXECUTION CORE
        </button>
      </div>
    </div>
  );
}