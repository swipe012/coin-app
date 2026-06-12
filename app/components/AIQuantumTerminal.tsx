"use client";

import {
  useEffect,
  useState,
} from "react";

type TerminalLog = {
  id: number;

  type:
    | "INFO"
    | "BUY"
    | "SELL"
    | "WARNING"
    | "SUCCESS";

  message: string;

  time: string;
};

export default function AIQuantumTerminal() {
  const [logs, setLogs] =
    useState<
      TerminalLog[]
    >([]);

  useEffect(() => {
    const actions = [
      {
        type: "BUY",
        text: "BTC LONG POSITION EXECUTED",
      },
      {
        type: "SELL",
        text: "ETH SHORT HEDGE ENABLED",
      },
      {
        type:
          "SUCCESS",
        text: "AI PROFIT EXTRACTION COMPLETE",
      },
      {
        type:
          "WARNING",
        text: "WHALE DETECTED IN ORDERBOOK",
      },
      {
        type: "INFO",
        text: "QUANTUM ENGINE RECALIBRATED",
      },
      {
        type: "BUY",
        text: "SEI MOMENTUM ENTRY DETECTED",
      },
      {
        type: "SELL",
        text: "RISK OFFLOAD ACTIVATED",
      },
    ];

    const createLog =
      () => {
        const random =
          actions[
            Math.floor(
              Math.random() *
                actions.length
            )
          ];

        const now =
          new Date();

        const time =
          now.toLocaleTimeString();

        setLogs(
          (
            prev
          ) => {
            const next =
              [
                {
                  id:
                    Date.now(),
                  type:
                    random.type as any,
                  message:
                    random.text,
                  time,
                },
                ...prev,
              ];

            return next.slice(
              0,
              14
            );
          }
        );
      };

    createLog();

    const interval =
      setInterval(
        createLog,
        1200
      );

    return () =>
      clearInterval(
        interval
      );
  }, []);

  const getColor = (
    type: string
  ) => {
    switch (type) {
      case "BUY":
        return "text-emerald-400";

      case "SELL":
        return "text-red-400";

      case "WARNING":
        return "text-yellow-400";

      case "SUCCESS":
        return "text-cyan-400";

      default:
        return "text-zinc-300";
    }
  };

  return (
    <div
      className="
        relative
        overflow-hidden
        rounded-[42px]
        border
        border-zinc-800
        bg-black/80
        backdrop-blur-3xl
        p-6
      "
    >
      <div
        className="
          absolute
          inset-0
          bg-[linear-gradient(to_bottom,rgba(255,255,255,0.03),transparent)]
        "
      />

      <div className="relative z-10">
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
                text-4xl
                font-black
              "
            >
              QUANTUM TERMINAL
            </div>

            <div
              className="
                text-zinc-500
                mt-1
              "
            >
              REALTIME AI EXECUTION LOG
            </div>
          </div>

          <div
            className="
              px-5
              py-2
              rounded-2xl
              bg-emerald-500
              text-black
              font-black
            "
          >
            LIVE
          </div>
        </div>

        <div
          className="
            rounded-3xl
            border
            border-zinc-800
            bg-zinc-950/80
            p-4
            h-[500px]
            overflow-y-auto
            space-y-3
          "
        >
          {logs.map(
            (
              log
            ) => (
              <div
                key={log.id}
                className="
                  flex
                  items-center
                  justify-between
                  rounded-2xl
                  border
                  border-zinc-800
                  bg-black/40
                  px-4
                  py-3
                "
              >
                <div
                  className="
                    flex
                    items-center
                    gap-4
                  "
                >
                  <div
                    className={`
                      font-black
                      ${getColor(
                        log.type
                      )}
                    `}
                  >
                    [
                    {
                      log.type
                    }
                    ]
                  </div>

                  <div
                    className="
                      font-semibold
                    "
                  >
                    {
                      log.message
                    }
                  </div>
                </div>

                <div
                  className="
                    text-zinc-500
                    text-sm
                    font-bold
                  "
                >
                  {
                    log.time
                  }
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}