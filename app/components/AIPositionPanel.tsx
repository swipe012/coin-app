"use client";

import {
  useEffect,
  useState,
} from "react";

export default function AIPositionPanel() {
  const [positions, setPositions] =
    useState<any[]>([]);

  useEffect(() => {
    const coins = [
      "BTC",
      "ETH",
      "XRP",
      "SOL",
      "DOGE",
      "SEI",
    ];

    const generate =
      () => {
        const data =
          coins.map(
            (coin) => {
              const pnl =
                Number(
                  (
                    Math.random() *
                      14 -
                    4
                  ).toFixed(2)
                );

              return {
                coin,

                side:
                  Math.random() >
                  0.5
                    ? "LONG"
                    : "SHORT",

                leverage:
                  Math.floor(
                    Math.random() *
                      15
                  ) + 1,

                entry:
                  Math.floor(
                    Math.random() *
                      100000000
                  ),

                pnl,
              };
            }
          );

        setPositions(data);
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
        rounded-[38px]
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
          left-[-120px]
          bottom-[-120px]
          w-[260px]
          h-[260px]
          rounded-full
          bg-yellow-500/10
          blur-3xl
        "
      />

      {/* top */}

      <div
        className="
          relative
          z-10
          flex
          items-center
          justify-between
          mb-6
        "
      >
        <div>
          <div
            className="
              text-4xl
              font-black
            "
          >
            AI POSITIONS
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            LIVE AUTO ENTRIES
          </div>
        </div>

        <div
          className="
            px-5
            py-3
            rounded-2xl
            bg-yellow-500
            text-black
            font-black
          "
        >
          ACTIVE
        </div>
      </div>

      {/* table */}

      <div
        className="
          relative
          z-10
          space-y-3
        "
      >
        {positions.map(
          (
            position,
            index
          ) => {
            const profit =
              position.pnl >=
              0;

            return (
              <div
                key={index}
                className="
                  rounded-3xl
                  border
                  border-zinc-800
                  bg-black/30
                  p-5
                  flex
                  items-center
                  justify-between
                "
              >
                {/* left */}

                <div>
                  <div
                    className="
                      text-2xl
                      font-black
                    "
                  >
                    {
                      position.coin
                    }
                  </div>

                  <div
                    className="
                      text-zinc-500
                      text-sm
                      mt-1
                    "
                  >
                    ENTRY ₩
                    {position.entry.toLocaleString()}
                  </div>
                </div>

                {/* center */}

                <div
                  className="
                    text-center
                  "
                >
                  <div
                    className={`
                      text-lg
                      font-black
                      ${
                        position.side ===
                        "LONG"
                          ? "text-green-400"
                          : "text-red-400"
                      }
                    `}
                  >
                    {
                      position.side
                    }
                  </div>

                  <div
                    className="
                      text-zinc-500
                      text-sm
                      mt-1
                    "
                  >
                    x
                    {
                      position.leverage
                    }
                  </div>
                </div>

                {/* right */}

                <div
                  className="
                    text-right
                  "
                >
                  <div
                    className={`
                      text-2xl
                      font-black
                      ${
                        profit
                          ? "text-green-400"
                          : "text-red-400"
                      }
                    `}
                  >
                    {profit
                      ? "+"
                      : ""}
                    {
                      position.pnl
                    }
                    %
                  </div>

                  <div
                    className="
                      text-zinc-500
                      text-sm
                      mt-1
                    "
                  >
                    LIVE PNL
                  </div>
                </div>
              </div>
            );
          }
        )}
      </div>
    </div>
  );
}