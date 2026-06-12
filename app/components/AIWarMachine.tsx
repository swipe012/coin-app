"use client";

import {
  useEffect,
  useState,
} from "react";

type Battlefield = {
  market: string;

  attackPower: number;

  defensePower: number;

  aiControl: number;

  whalePressure: number;

  mode:
    | "DOMINATING"
    | "BALANCED"
    | "DEFENDING";

  target:
    | "LONG"
    | "SHORT";
};

export default function AIWarMachine() {
  const [rows, setRows] =
    useState<
      Battlefield[]
    >([]);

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
        const next: Battlefield[] =
          markets.map(
            (market) => {
              const attackPower =
                Math.floor(
                  40 +
                    Math.random() *
                      60
                );

              const defensePower =
                Math.floor(
                  40 +
                    Math.random() *
                      60
                );

              const aiControl =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              const whalePressure =
                Math.floor(
                  Math.random() *
                    100
                );

              let mode:
                | "DOMINATING"
                | "BALANCED"
                | "DEFENDING" =
                "BALANCED";

              if (
                attackPower >=
                75
              ) {
                mode =
                  "DOMINATING";
              } else if (
                whalePressure >=
                70
              ) {
                mode =
                  "DEFENDING";
              }

              return {
                market,

                attackPower,

                defensePower,

                aiControl,

                whalePressure,

                mode,

                target:
                  attackPower >
                  defensePower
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
        2300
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
          top-[-100px]
          left-[-100px]
          w-[320px]
          h-[320px]
          rounded-full
          bg-red-500/10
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
              WAR MACHINE
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              AI MARKET DOMINATION ENGINE
            </div>
          </div>

          <div
            className="
              px-5
              py-3
              rounded-2xl
              bg-red-500
              text-white
              font-black
            "
          >
            ACTIVE COMBAT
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
                      TARGET:
                      {" "}
                      {
                        row.target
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
                    <PowerBox
                      title="ATTACK"
                      value={
                        row.attackPower
                      }
                      color="text-red-400"
                    />

                    <PowerBox
                      title="DEFENSE"
                      value={
                        row.defensePower
                      }
                      color="text-cyan-400"
                    />

                    <PowerBox
                      title="AI CTRL"
                      value={
                        row.aiControl
                      }
                      color="text-green-400"
                    />

                    <div
                      className={`
                        px-5
                        py-3
                        rounded-2xl
                        font-black
                        ${
                          row.mode ===
                          "DOMINATING"
                            ? "bg-red-500 text-white"
                            : row.mode ===
                                "BALANCED"
                              ? "bg-yellow-500 text-black"
                              : "bg-cyan-500 text-black"
                        }
                      `}
                    >
                      {row.mode}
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
                      WHALE PRESSURE
                    </div>

                    <div className="font-black">
                      {
                        row.whalePressure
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
                        bg-red-400
                      "
                      style={{
                        width: `${row.whalePressure}%`,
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

function PowerBox({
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
        {value}%
      </div>
    </div>
  );
}