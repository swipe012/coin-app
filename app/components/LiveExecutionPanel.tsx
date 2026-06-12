"use client";

import {
  useEffect,
  useState,
} from "react";

export default function LiveExecutionPanel() {
  const [logs, setLogs] =
    useState<any[]>([]);

  useEffect(() => {
    const coins = [
      "BTC",
      "ETH",
      "XRP",
      "SOL",
      "DOGE",
      "SEI",
      "PEPE",
    ];

    const actions = [
      "AUTO LONG EXECUTED",
      "AUTO SHORT EXECUTED",
      "TP HIT",
      "SL HIT",
      "AI ENTRY DETECTED",
      "POSITION CLOSED",
      "SCALPING ENTRY",
      "TREND ENTRY",
    ];

    const generate =
      () => ({
        coin:
          coins[
            Math.floor(
              Math.random() *
                coins.length
            )
          ],

        action:
          actions[
            Math.floor(
              Math.random() *
                actions.length
            )
          ],

        price: Math.floor(
          Math.random() *
            100000000
        ),

        pnl: Number(
          (
            Math.random() *
              12 -
            3
          ).toFixed(2)
        ),

        time:
          new Date().toLocaleTimeString(),
      });

    setLogs(
      Array.from({
        length: 12,
      }).map(generate)
    );

    const interval =
      setInterval(() => {
        setLogs(
          (prev) => {
            const next = [
              generate(),
              ...prev,
            ];

            return next.slice(
              0,
              12
            );
          }
        );
      }, 900);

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
          right-[-100px]
          top-[-100px]
          w-[240px]
          h-[240px]
          rounded-full
          bg-green-500/10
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
            LIVE EXECUTION
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            REALTIME AUTO
            TRADING FLOW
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
          AI ENGINE
        </div>
      </div>

      {/* logs */}

      <div
        className="
          relative
          z-10
          space-y-3
        "
      >
        {logs.map(
          (
            log,
            index
          ) => {
            const profit =
              log.pnl >= 0;

            return (
              <div
                key={index}
                className="
                  rounded-3xl
                  border
                  border-zinc-800
                  bg-black/30
                  p-5
                  transition-all
                  duration-300
                "
              >
                <div
                  className="
                    flex
                    items-center
                    justify-between
                  "
                >
                  {/* left */}

                  <div
                    className="
                      flex
                      items-center
                      gap-4
                    "
                  >
                    <div
                      className={`
                        w-3
                        h-3
                        rounded-full
                        animate-pulse
                        ${
                          profit
                            ? "bg-green-400"
                            : "bg-red-400"
                        }
                      `}
                    />

                    <div>
                      <div
                        className="
                          text-2xl
                          font-black
                        "
                      >
                        {
                          log.coin
                        }
                      </div>

                      <div
                        className="
                          text-zinc-500
                          text-sm
                          mt-1
                        "
                      >
                        {
                          log.time
                        }
                      </div>
                    </div>
                  </div>

                  {/* center */}

                  <div
                    className="
                      text-center
                    "
                  >
                    <div
                      className="
                        text-lg
                        font-bold
                      "
                    >
                      {
                        log.action
                      }
                    </div>

                    <div
                      className="
                        text-zinc-500
                        text-sm
                        mt-1
                      "
                    >
                      ₩
                      {log.price.toLocaleString()}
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
                      {log.pnl}%
                    </div>

                    <div
                      className="
                        text-zinc-500
                        text-sm
                        mt-1
                      "
                    >
                      REALTIME
                    </div>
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