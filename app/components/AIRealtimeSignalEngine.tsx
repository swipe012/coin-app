"use client";

import {
  useEffect,
  useState,
} from "react";

type Signal = {
  market: string;

  signal:
    | "STRONG BUY"
    | "BUY"
    | "SHORT"
    | "EXIT";

  confidence: number;

  aiScore: number;

  volume: number;

  momentum: number;

  status:
    | "ACTIVE"
    | "WATCHING";
};

export default function AIRealtimeSignalEngine() {
  const [signals, setSignals] =
    useState<
      Signal[]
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
        const next: Signal[] =
          markets.map(
            (market) => {
              const score =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              let signal:
                | "STRONG BUY"
                | "BUY"
                | "SHORT"
                | "EXIT";

              if (
                score >= 90
              ) {
                signal =
                  "STRONG BUY";
              } else if (
                score >= 75
              ) {
                signal =
                  "BUY";
              } else if (
                score <= 58
              ) {
                signal =
                  "SHORT";
              } else {
                signal =
                  "EXIT";
              }

              return {
                market,

                signal,

                confidence:
                  Number(
                    (
                      60 +
                      Math.random() *
                        40
                    ).toFixed(
                      1
                    )
                  ),

                aiScore: score,

                volume:
                  Number(
                    (
                      Math.random() *
                      5
                    ).toFixed(
                      2
                    )
                  ),

                momentum:
                  Number(
                    (
                      Math.random() *
                        100 -
                      50
                    ).toFixed(
                      1
                    )
                  ),

                status:
                  Math.random() >
                  0.3
                    ? "ACTIVE"
                    : "WATCHING",
              };
            }
          );

        next.sort(
          (a, b) =>
            b.aiScore -
            a.aiScore
        );

        setSignals(next);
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
      <div
        className="
          absolute
          bottom-[-120px]
          right-[-120px]
          w-[300px]
          h-[300px]
          rounded-full
          bg-yellow-500/10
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
            REALTIME SIGNAL ENGINE
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            AI ENTRY DECISION
            SYSTEM
          </div>
        </div>

        <div
          className="
            px-5
            py-3
            rounded-2xl
            bg-yellow-400
            text-black
            font-black
          "
        >
          LIVE SIGNALS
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
        {signals.map(
          (
            signal,
            index
          ) => {
            const signalColor =
              signal.signal ===
              "STRONG BUY"
                ? "bg-green-500 text-black"
                : signal.signal ===
                    "BUY"
                  ? "bg-cyan-500 text-black"
                  : signal.signal ===
                      "SHORT"
                    ? "bg-red-500 text-white"
                    : "bg-zinc-700 text-white";

            return (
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
                        text-3xl
                        font-black
                      "
                    >
                      {
                        signal.market
                      }
                    </div>

                    <div
                      className="
                        text-zinc-500
                        mt-1
                      "
                    >
                      AI SCORE
                      {" "}
                      {
                        signal.aiScore
                      }
                    </div>
                  </div>

                  <div
                    className={`
                      px-4
                      py-2
                      rounded-2xl
                      text-sm
                      font-black
                      ${signalColor}
                    `}
                  >
                    {
                      signal.signal
                    }
                  </div>
                </div>

                <div
                  className="
                    space-y-4
                  "
                >
                  <Metric
                    title="CONFIDENCE"
                    value={`${signal.confidence}%`}
                    width={
                      signal.confidence
                    }
                    color="bg-green-400"
                  />

                  <Metric
                    title="VOLUME FORCE"
                    value={`${signal.volume}x`}
                    width={
                      signal.volume *
                      20
                    }
                    color="bg-cyan-400"
                  />

                  <Metric
                    title="MOMENTUM"
                    value={`${signal.momentum}`}
                    width={
                      Math.abs(
                        signal.momentum
                      ) * 2
                    }
                    color={
                      signal.momentum >=
                      0
                        ? "bg-green-400"
                        : "bg-red-400"
                    }
                  />
                </div>

                <div
                  className="
                    mt-5
                    flex
                    items-center
                    justify-between
                  "
                >
                  <div
                    className={`
                      text-xs
                      font-black
                      px-3
                      py-1
                      rounded-xl
                      ${
                        signal.status ===
                        "ACTIVE"
                          ? "bg-green-500 text-black"
                          : "bg-yellow-500 text-black"
                      }
                    `}
                  >
                    {
                      signal.status
                    }
                  </div>

                  <div
                    className="
                      text-zinc-500
                      text-sm
                    "
                  >
                    AI EXECUTION READY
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

function Metric({
  title,
  value,
  width,
  color,
}: {
  title: string;

  value: string;

  width: number;

  color: string;
}) {
  return (
    <div>
      <div
        className="
          flex
          items-center
          justify-between
          mb-2
        "
      >
        <span
          className="
            text-zinc-500
            text-sm
            font-bold
          "
        >
          {title}
        </span>

        <span
          className="
            font-black
          "
        >
          {value}
        </span>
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
              width,
              100
            )}%`,
          }}
        />
      </div>
    </div>
  );
}