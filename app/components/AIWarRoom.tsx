"use client";

import {
  useEffect,
  useState,
} from "react";

type Threat = {
  market: string;

  danger: number;

  liquidation: number;

  volatility: number;

  manipulation: number;

  action:
    | "BLOCK"
    | "MONITOR"
    | "ATTACK";

  side:
    | "LONG"
    | "SHORT";
};

export default function AIWarRoom() {
  const [rows, setRows] =
    useState<Threat[]>(
      []
    );

  useEffect(() => {
    const assets = [
      "BTC",
      "ETH",
      "SOL",
      "XRP",
      "DOGE",
      "PEPE",
      "SEI",
      "ONDO",
    ];

    const generate =
      () => {
        const next: Threat[] =
          assets.map(
            (
              market
            ) => {
              const danger =
                Math.floor(
                  20 +
                    Math.random() *
                      80
                );

              const liquidation =
                Math.floor(
                  Math.random() *
                    100
                );

              const volatility =
                Math.floor(
                  10 +
                    Math.random() *
                      90
                );

              const manipulation =
                Math.floor(
                  Math.random() *
                    100
                );

              let action:
                | "BLOCK"
                | "MONITOR"
                | "ATTACK" =
                "MONITOR";

              if (
                danger >= 75
              ) {
                action =
                  "BLOCK";
              } else if (
                danger <= 35
              ) {
                action =
                  "ATTACK";
              }

              return {
                market,

                danger,

                liquidation,

                volatility,

                manipulation,

                action,

                side:
                  Math.random() >
                  0.5
                    ? "LONG"
                    : "SHORT",
              };
            }
          );

        next.sort(
          (a, b) =>
            b.danger -
            a.danger
        );

        setRows(next);
      };

    generate();

    const interval =
      setInterval(
        generate,
        1700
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
          right-[-180px]
          top-[-180px]
          w-[420px]
          h-[420px]
          rounded-full
          bg-orange-500/10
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
            AI WAR ROOM
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            MARKET THREAT
            DEFENSE GRID
          </div>
        </div>

        <div
          className="
            px-5
            py-3
            rounded-2xl
            bg-orange-500
            text-black
            font-black
          "
        >
          DEFENSE ACTIVE
        </div>
      </div>

      <div
        className="
          relative
          z-10
          overflow-x-auto
        "
      >
        <table
          className="
            w-full
            border-collapse
          "
        >
          <thead>
            <tr
              className="
                border-b
                border-zinc-800
                text-zinc-500
              "
            >
              <th className="text-left py-4">
                MARKET
              </th>

              <th className="text-left py-4">
                SIDE
              </th>

              <th className="text-left py-4">
                DANGER
              </th>

              <th className="text-left py-4">
                LIQUIDATION
              </th>

              <th className="text-left py-4">
                VOLATILITY
              </th>

              <th className="text-left py-4">
                MANIPULATION
              </th>

              <th className="text-left py-4">
                AI ACTION
              </th>
            </tr>
          </thead>

          <tbody>
            {rows.map(
              (
                row,
                index
              ) => {
                return (
                  <tr
                    key={index}
                    className="
                      border-b
                      border-zinc-900
                    "
                  >
                    <td className="py-5 text-2xl font-black">
                      {
                        row.market
                      }
                    </td>

                    <td
                      className={`py-5 font-black ${
                        row.side ===
                        "LONG"
                          ? "text-green-400"
                          : "text-red-400"
                      }`}
                    >
                      {
                        row.side
                      }
                    </td>

                    <td className="py-5">
                      <Bar
                        value={
                          row.danger
                        }
                        color={
                          row.danger >=
                          70
                            ? "bg-red-500"
                            : row.danger >=
                                40
                              ? "bg-yellow-400"
                              : "bg-green-400"
                        }
                      />
                    </td>

                    <td className="py-5">
                      <Bar
                        value={
                          row.liquidation
                        }
                        color="bg-orange-400"
                      />
                    </td>

                    <td className="py-5">
                      <Bar
                        value={
                          row.volatility
                        }
                        color="bg-cyan-400"
                      />
                    </td>

                    <td className="py-5">
                      <Bar
                        value={
                          row.manipulation
                        }
                        color="bg-pink-400"
                      />
                    </td>

                    <td className="py-5">
                      <div
                        className={`
                          inline-flex
                          px-4
                          py-2
                          rounded-xl
                          text-xs
                          font-black
                          ${
                            row.action ===
                            "BLOCK"
                              ? "bg-red-500 text-white"
                              : row.action ===
                                  "MONITOR"
                                ? "bg-yellow-400 text-black"
                                : "bg-green-500 text-black"
                          }
                        `}
                      >
                        {
                          row.action
                        }
                      </div>
                    </td>
                  </tr>
                );
              }
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Bar({
  value,
  color,
}: {
  value: number;

  color: string;
}) {
  return (
    <div
      className="
        flex
        items-center
        gap-3
      "
    >
      <div
        className="
          w-[120px]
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

      <span
        className="
          font-black
        "
      >
        {value}%
      </span>
    </div>
  );
}