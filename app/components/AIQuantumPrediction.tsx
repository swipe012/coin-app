"use client";

import {
  useEffect,
  useState,
} from "react";

type Prediction = {
  market: string;

  futurePrice: number;

  probability: number;

  volatility: number;

  aiConfidence: number;

  direction:
    | "LONG"
    | "SHORT";

  state:
    | "SAFE"
    | "DANGER"
    | "EXPLOSIVE";
};

export default function AIQuantumPrediction() {
  const [rows, setRows] =
    useState<
      Prediction[]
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
        const next: Prediction[] =
          markets.map(
            (
              market
            ) => {
              const probability =
                Math.floor(
                  45 +
                    Math.random() *
                      55
                );

              const volatility =
                Math.floor(
                  Math.random() *
                    100
                );

              const aiConfidence =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              let state:
                | "SAFE"
                | "DANGER"
                | "EXPLOSIVE" =
                "SAFE";

              if (
                volatility >=
                75
              ) {
                state =
                  "EXPLOSIVE";
              } else if (
                volatility >=
                50
              ) {
                state =
                  "DANGER";
              }

              return {
                market,

                futurePrice:
                  Math.floor(
                    1000 +
                      Math.random() *
                        100000
                  ),

                probability,

                volatility,

                aiConfidence,

                direction:
                  Math.random() >
                  0.5
                    ? "LONG"
                    : "SHORT",

                state,
              };
            }
          );

        next.sort(
          (a, b) =>
            b.aiConfidence -
            a.aiConfidence
        );

        setRows(next);
      };

    generate();

    const interval =
      setInterval(
        generate,
        1200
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
          left-[-180px]
          bottom-[-180px]
          w-[420px]
          h-[420px]
          rounded-full
          bg-cyan-500/10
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
            QUANTUM PREDICTION
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            AI FUTURE MARKET SIMULATION
          </div>
        </div>

        <div
          className="
            px-5
            py-3
            rounded-2xl
            bg-cyan-500
            text-black
            font-black
          "
        >
          FUTURE AI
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
                    AI FUTURE PRICE
                  </div>

                  <div
                    className="
                      mt-1
                      text-xl
                      font-black
                      text-cyan-400
                    "
                  >
                    ₩
                    {row.futurePrice.toLocaleString()}
                  </div>
                </div>

                <div
                  className={`
                    px-4
                    py-2
                    rounded-xl
                    text-sm
                    font-black
                    ${
                      row.direction ===
                      "LONG"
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

              <Metric
                title="SUCCESS RATE"
                value={
                  row.probability
                }
                color="bg-green-400"
              />

              <Metric
                title="VOLATILITY"
                value={
                  row.volatility
                }
                color="bg-red-400"
              />

              <Metric
                title="AI CONFIDENCE"
                value={
                  row.aiConfidence
                }
                color="bg-cyan-400"
              />

              <div
                className={`
                  mt-5
                  rounded-2xl
                  px-4
                  py-3
                  text-center
                  font-black
                  ${
                    row.state ===
                    "SAFE"
                      ? "bg-green-500 text-black"
                      : row.state ===
                          "DANGER"
                        ? "bg-yellow-400 text-black"
                        : "bg-red-500 text-white"
                  }
                `}
              >
                {row.state}
              </div>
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