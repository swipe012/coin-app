"use client";

import {
  useEffect,
  useState,
} from "react";

type Radar = {
  market: string;
  volatility: number;
  momentum: number;
  liquidity: number;
  aiScore: number;
};

export default function AIQuantumRadar() {
  const [data, setData] =
    useState<Radar[]>(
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
        const result =
          Array.from({
            length: 6,
          }).map(() => ({
            market:
              markets[
                Math.floor(
                  Math.random() *
                    markets.length
                )
              ],

            volatility:
              Math.floor(
                40 +
                  Math.random() *
                    60
              ),

            momentum:
              Math.floor(
                40 +
                  Math.random() *
                    60
              ),

            liquidity:
              Math.floor(
                40 +
                  Math.random() *
                    60
              ),

            aiScore:
              Math.floor(
                50 +
                  Math.random() *
                    50
              ),
          }));

        setData(result);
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
      {/* glow */}

      <div
        className="
          absolute
          top-[-140px]
          right-[-140px]
          w-[300px]
          h-[300px]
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
            AI QUANTUM RADAR
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            MULTI-DIMENSIONAL
            MARKET ANALYZER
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
          LIVE SCAN
        </div>
      </div>

      {/* table */}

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
            min-w-[900px]
          "
        >
          <thead>
            <tr
              className="
                text-zinc-500
                border-b
                border-zinc-800
              "
            >
              <th className="text-left py-4">
                MARKET
              </th>

              <th className="text-left py-4">
                VOLATILITY
              </th>

              <th className="text-left py-4">
                MOMENTUM
              </th>

              <th className="text-left py-4">
                LIQUIDITY
              </th>

              <th className="text-left py-4">
                AI SCORE
              </th>

              <th className="text-left py-4">
                STATUS
              </th>
            </tr>
          </thead>

          <tbody>
            {data.map(
              (
                item,
                index
              ) => {
                const hot =
                  item.aiScore >=
                  80;

                return (
                  <tr
                    key={index}
                    className="
                      border-b
                      border-zinc-900
                    "
                  >
                    <td
                      className="
                        py-5
                        text-2xl
                        font-black
                      "
                    >
                      {
                        item.market
                      }
                    </td>

                    <td className="py-5">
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
                            className="
                              h-full
                              bg-red-500
                            "
                            style={{
                              width: `${item.volatility}%`,
                            }}
                          />
                        </div>

                        <div
                          className="
                            font-bold
                          "
                        >
                          {
                            item.volatility
                          }
                          %
                        </div>
                      </div>
                    </td>

                    <td className="py-5">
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
                            className="
                              h-full
                              bg-green-500
                            "
                            style={{
                              width: `${item.momentum}%`,
                            }}
                          />
                        </div>

                        <div
                          className="
                            font-bold
                          "
                        >
                          {
                            item.momentum
                          }
                          %
                        </div>
                      </div>
                    </td>

                    <td className="py-5">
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
                            className="
                              h-full
                              bg-blue-500
                            "
                            style={{
                              width: `${item.liquidity}%`,
                            }}
                          />
                        </div>

                        <div
                          className="
                            font-bold
                          "
                        >
                          {
                            item.liquidity
                          }
                          %
                        </div>
                      </div>
                    </td>

                    <td
                      className="
                        py-5
                        text-xl
                        font-black
                      "
                    >
                      {
                        item.aiScore
                      }
                    </td>

                    <td className="py-5">
                      <div
                        className={`
                          inline-flex
                          px-4
                          py-2
                          rounded-xl
                          font-black
                          ${
                            hot
                              ? "bg-green-500 text-black"
                              : "bg-yellow-400 text-black"
                          }
                        `}
                      >
                        {hot
                          ? "HIGH CONFIDENCE"
                          : "WATCH"}
                      </div>
                    </td>
                  </tr>
                );
              }
            )}
          </tbody>
        </table>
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
            QUANTUM CORE
          </div>

          <div
            className="
              text-2xl
              font-black
              mt-2
            "
          >
            4D MARKET MODEL ACTIVE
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
          RUN DEEP ANALYSIS
        </button>
      </div>
    </div>
  );
}