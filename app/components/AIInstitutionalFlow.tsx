"use client";

import {
  useEffect,
  useState,
} from "react";

type Flow = {
  market: string;

  institution: string;

  direction:
    | "ACCUMULATE"
    | "DISTRIBUTE";

  strength: number;

  amount: number;

  confidence: number;

  signal:
    | "BULLISH"
    | "BEARISH"
    | "NEUTRAL";
};

export default function AIInstitutionalFlow() {
  const [rows, setRows] =
    useState<Flow[]>(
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

    const institutions = [
      "BLACKROCK",
      "JUMP",
      "CITADEL",
      "GALAXY",
      "WINTERMUTE",
      "ALAMEDA",
    ];

    const generate =
      () => {
        const next: Flow[] =
          markets.map(
            (market) => {
              const strength =
                Math.floor(
                  40 +
                    Math.random() *
                      60
                );

              const bullish =
                Math.random() >
                0.45;

              return {
                market,

                institution:
                  institutions[
                    Math.floor(
                      Math.random() *
                        institutions.length
                    )
                  ],

                direction:
                  bullish
                    ? "ACCUMULATE"
                    : "DISTRIBUTE",

                strength,

                amount:
                  Math.floor(
                    100 +
                      Math.random() *
                        5000
                  ),

                confidence:
                  Math.floor(
                    50 +
                      Math.random() *
                        50
                  ),

                signal:
                  strength >=
                  75
                    ? bullish
                      ? "BULLISH"
                      : "BEARISH"
                    : "NEUTRAL",
              };
            }
          );

        setRows(next);
      };

    generate();

    const interval =
      setInterval(
        generate,
        2200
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
          right-[-120px]
          w-[350px]
          h-[350px]
          rounded-full
          bg-orange-500/10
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
              INSTITUTIONAL FLOW
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              SMART MONEY TRACKING ENGINE
            </div>
          </div>

          <div
            className="
              px-5
              py-3
              rounded-2xl
              bg-orange-400
              text-black
              font-black
            "
          >
            LIVE FLOW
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
                      {
                        row.institution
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
                        BTC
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
                        CONFIDENCE
                      </div>

                      <div
                        className="
                          text-2xl
                          font-black
                        "
                      >
                        {
                          row.confidence
                        }
                        %
                      </div>
                    </div>

                    <div
                      className={`
                        px-5
                        py-3
                        rounded-2xl
                        font-black
                        ${
                          row.direction ===
                          "ACCUMULATE"
                            ? "bg-green-500 text-black"
                            : "bg-red-500 text-white"
                        }
                      `}
                    >
                      {
                        row.direction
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
                      MARKET CONTROL
                    </div>

                    <div className="font-black">
                      {
                        row.strength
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
                      className={`
                        h-full
                        ${
                          row.direction ===
                          "ACCUMULATE"
                            ? "bg-green-400"
                            : "bg-red-400"
                        }
                      `}
                      style={{
                        width: `${row.strength}%`,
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