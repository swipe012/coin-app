"use client";

import {
  useEffect,
  useState,
} from "react";

type Funding = {
  market: string;
  funding: number;
  trend: string;
  risk: string;
};

export default function AIFundingRatePanel() {
  const [data, setData] =
    useState<Funding[]>(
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
      "PEPE",
      "ONDO",
    ];

    const generate =
      () => {
        const next =
          markets.map(
            (
              market
            ) => {
              const funding =
                Number(
                  (
                    Math.random() *
                      0.2 -
                    0.1
                  ).toFixed(4)
                );

              return {
                market,

                funding,

                trend:
                  funding >
                  0
                    ? "LONG HEAVY"
                    : "SHORT HEAVY",

                risk:
                  Math.abs(
                    funding
                  ) > 0.06
                    ? "HIGH"
                    : Math.abs(
                          funding
                        ) >
                        0.03
                      ? "MEDIUM"
                      : "LOW",
              };
            }
          );

        setData(next);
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
      {/* glow */}

      <div
        className="
          absolute
          top-[-120px]
          right-[-120px]
          w-[260px]
          h-[260px]
          rounded-full
          bg-purple-500/10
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
            FUNDING RATE AI
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            DERIVATIVE MARKET
            PRESSURE ENGINE
          </div>
        </div>

        <div
          className="
            px-5
            py-3
            rounded-2xl
            bg-purple-500
            text-white
            font-black
          "
        >
          FUTURES FLOW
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
          gap-4
        "
      >
        {data.map(
          (
            item,
            index
          ) => {
            const positive =
              item.funding >
              0;

            return (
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
                    mb-5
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
                        item.risk ===
                        "HIGH"
                          ? "bg-red-500 text-white"
                          : item.risk ===
                              "MEDIUM"
                            ? "bg-yellow-500 text-black"
                            : "bg-green-500 text-black"
                      }
                    `}
                  >
                    {
                      item.risk
                    }
                  </div>
                </div>

                <div
                  className={`
                    text-4xl
                    font-black
                    ${
                      positive
                        ? "text-red-400"
                        : "text-green-400"
                    }
                  `}
                >
                  {
                    positive
                      ? "+"
                      : ""
                  }
                  {
                    item.funding
                  }
                  %
                </div>

                <div
                  className="
                    text-zinc-500
                    mt-3
                  "
                >
                  {item.trend}
                </div>

                {/* bar */}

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
                        positive
                          ? "bg-red-500"
                          : "bg-green-500"
                      }
                    `}
                    style={{
                      width: `${Math.min(
                        Math.abs(
                          item.funding
                        ) * 1000,
                        100
                      )}%`,
                    }}
                  />
                </div>
              </div>
            );
          }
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
            MARKET STATUS
          </div>

          <div
            className="
              text-2xl
              font-black
              mt-2
            "
          >
            DERIVATIVE ANALYSIS ACTIVE
          </div>
        </div>

        <button
          className="
            px-8
            py-4
            rounded-2xl
            bg-purple-500
            text-white
            font-black
            hover:scale-105
            transition-all
          "
        >
          OPEN FUTURES MAP
        </button>
      </div>
    </div>
  );
}