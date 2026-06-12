"use client";

import {
  useEffect,
  useState,
} from "react";

type Allocation = {
  sector: string;

  capital: number;

  risk: number;

  profit: number;

  transfer: number;

  mode:
    | "SAFE"
    | "ATTACK"
    | "DEFENSE";

  destination:
    | "UPBIT"
    | "BINANCE";
};

export default function AICapitalAllocator() {
  const [rows, setRows] =
    useState<
      Allocation[]
    >([]);

  useEffect(() => {
    const sectors = [
      "SPOT CORE",
      "FUTURES ENGINE",
      "SAFE RESERVE",
      "AI SCALPING",
      "SWING ENGINE",
      "HEDGE SYSTEM",
    ];

    const generate =
      () => {
        const next: Allocation[] =
          sectors.map(
            (
              sector
            ) => {
              const capital =
                Math.floor(
                  100 +
                    Math.random() *
                      900
                );

              const risk =
                Math.floor(
                  Math.random() *
                    100
                );

              const profit =
                Number(
                  (
                    Math.random() *
                      15 -
                    3
                  ).toFixed(2)
                );

              const transfer =
                Math.floor(
                  Math.random() *
                    40
                );

              let mode:
                | "SAFE"
                | "ATTACK"
                | "DEFENSE" =
                "SAFE";

              if (
                risk >= 75
              ) {
                mode =
                  "DEFENSE";
              } else if (
                profit >= 6
              ) {
                mode =
                  "ATTACK";
              }

              const destination:
                | "UPBIT"
                | "BINANCE" =
                sector.includes(
                  "FUTURES"
                ) ||
                sector.includes(
                  "SCALPING"
                )
                  ? "BINANCE"
                  : "UPBIT";

              return {
                sector,

                capital,

                risk,

                profit,

                transfer,

                mode,

                destination,
              };
            }
          );

        setRows(next);
      };

    generate();

    const interval =
      setInterval(
        generate,
        1500
      );

    return () =>
      clearInterval(
        interval
      );
  }, []);

  const totalCapital =
    rows.reduce(
      (
        acc,
        row
      ) =>
        acc +
        row.capital,
      0
    );

  const futuresCapital =
    rows
      .filter(
        (r) =>
          r.destination ===
          "BINANCE"
      )
      .reduce(
        (
          acc,
          row
        ) =>
          acc +
          row.capital,
        0
      );

  const spotCapital =
    rows
      .filter(
        (r) =>
          r.destination ===
          "UPBIT"
      )
      .reduce(
        (
          acc,
          row
        ) =>
          acc +
          row.capital,
        0
      );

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
          bg-green-500/10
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
              CAPITAL ALLOCATOR
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              AI CAPITAL PROTECTION & DISTRIBUTION
            </div>
          </div>

          <div
            className="
              px-5
              py-3
              rounded-2xl
              bg-green-500
              text-black
              font-black
            "
          >
            SAFE MONEY FLOW
          </div>
        </div>

        <div
          className="
            grid
            grid-cols-1
            xl:grid-cols-3
            gap-5
            mb-8
          "
        >
          <SummaryCard
            title="TOTAL CAPITAL"
            value={`${totalCapital.toLocaleString()} USDT`}
            color="text-white"
          />

          <SummaryCard
            title="UPBIT SAFE CORE"
            value={`${spotCapital.toLocaleString()} USDT`}
            color="text-green-400"
          />

          <SummaryCard
            title="BINANCE ATTACK"
            value={`${futuresCapital.toLocaleString()} USDT`}
            color="text-red-400"
          />
        </div>

        <div
          className="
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
                    mb-5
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
                        row.sector
                      }
                    </div>

                    <div
                      className="
                        text-sm
                        text-zinc-500
                        mt-2
                      "
                    >
                      {
                        row.destination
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
                        "SAFE"
                          ? "bg-green-500 text-black"
                          : row.mode ===
                              "ATTACK"
                            ? "bg-red-500 text-white"
                            : "bg-yellow-500 text-black"
                      }
                    `}
                  >
                    {row.mode}
                  </div>
                </div>

                <Metric
                  title="CAPITAL"
                  value={
                    row.capital /
                    10
                  }
                  label={`${row.capital} USDT`}
                  color="bg-cyan-400"
                />

                <Metric
                  title="RISK"
                  value={row.risk}
                  label={`${row.risk}%`}
                  color="bg-red-400"
                />

                <Metric
                  title="PROFIT"
                  value={Math.min(
                    Math.abs(
                      row.profit
                    ) * 8,
                    100
                  )}
                  label={`${row.profit}%`}
                  color="bg-green-400"
                />

                <Metric
                  title="TRANSFER"
                  value={
                    row.transfer
                  }
                  label={`${row.transfer}%`}
                  color="bg-purple-400"
                />
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}

function SummaryCard({
  title,
  value,
  color,
}: {
  title: string;
  value: string;
  color: string;
}) {
  return (
    <div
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
          text-sm
          text-zinc-500
          font-bold
        "
      >
        {title}
      </div>

      <div
        className={`
          mt-3
          text-3xl
          font-black
          ${color}
        `}
      >
        {value}
      </div>
    </div>
  );
}

function Metric({
  title,
  value,
  label,
  color,
}: {
  title: string;
  value: number;
  label: string;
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

        <div className="font-black">
          {label}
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
            width: `${Math.min(
              value,
              100
            )}%`,
          }}
        />
      </div>
    </div>
  );
}