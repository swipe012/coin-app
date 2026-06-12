"use client";

import {
  useEffect,
  useState,
} from "react";

type BrainNode = {
  name: string;

  status:
    | "ACTIVE"
    | "LEARNING"
    | "ANALYZING"
    | "EXECUTING";

  cpu: number;

  confidence: number;

  latency: number;
};

export default function AIAutonomousBrain() {
  const [nodes, setNodes] =
    useState<BrainNode[]>(
      []
    );

  useEffect(() => {
    const names = [
      "Pattern AI",
      "Whale AI",
      "Execution AI",
      "Risk AI",
      "Momentum AI",
      "Liquidity AI",
      "Macro AI",
      "Sentiment AI",
    ];

    const statuses: BrainNode["status"][] =
      [
        "ACTIVE",
        "LEARNING",
        "ANALYZING",
        "EXECUTING",
      ];

    const generate =
      () => {
        const next =
          names.map(
            (name) => ({
              name,

              status:
                statuses[
                  Math.floor(
                    Math.random() *
                      statuses.length
                  )
                ],

              cpu: Math.floor(
                30 +
                  Math.random() *
                    70
              ),

              confidence:
                Math.floor(
                  60 +
                    Math.random() *
                      40
                ),

              latency:
                Number(
                  (
                    Math.random() *
                      1.5 +
                    0.2
                  ).toFixed(2)
                ),
            })
          );

        setNodes(next);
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
          top-[-120px]
          right-[-120px]
          w-[320px]
          h-[320px]
          rounded-full
          bg-fuchsia-500/10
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
            AUTONOMOUS AI BRAIN
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            MULTI-CORE
            DECISION ENGINE
          </div>
        </div>

        <div
          className="
            px-5
            py-3
            rounded-2xl
            bg-fuchsia-500
            text-white
            font-black
          "
        >
          AI ONLINE
        </div>
      </div>

      <div
        className="
          relative
          z-10
          grid
          grid-cols-1
          md:grid-cols-2
          xl:grid-cols-4
          gap-5
        "
      >
        {nodes.map(
          (
            node,
            index
          ) => {
            const statusColor =
              node.status ===
              "ACTIVE"
                ? "bg-green-500 text-black"
                : node.status ===
                    "LEARNING"
                  ? "bg-blue-500 text-white"
                  : node.status ===
                      "ANALYZING"
                    ? "bg-yellow-500 text-black"
                    : "bg-red-500 text-white";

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
                  "
                >
                  <div
                    className="
                      text-2xl
                      font-black
                    "
                  >
                    {node.name}
                  </div>

                  <div
                    className={`
                      px-3
                      py-1
                      rounded-xl
                      text-xs
                      font-black
                      ${statusColor}
                    `}
                  >
                    {node.status}
                  </div>
                </div>

                <div className="mt-6">
                  <div
                    className="
                      flex
                      justify-between
                      mb-2
                    "
                  >
                    <span
                      className="
                        text-zinc-400
                        font-bold
                      "
                    >
                      CPU LOAD
                    </span>

                    <span
                      className="
                        font-black
                      "
                    >
                      {node.cpu}%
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
                      className="
                        h-full
                        bg-fuchsia-500
                      "
                      style={{
                        width: `${node.cpu}%`,
                      }}
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <div
                    className="
                      flex
                      justify-between
                    "
                  >
                    <span
                      className="
                        text-zinc-400
                        font-bold
                      "
                    >
                      CONFIDENCE
                    </span>

                    <span
                      className="
                        text-green-400
                        font-black
                      "
                    >
                      {
                        node.confidence
                      }
                      %
                    </span>
                  </div>
                </div>

                <div className="mt-4">
                  <div
                    className="
                      flex
                      justify-between
                    "
                  >
                    <span
                      className="
                        text-zinc-400
                        font-bold
                      "
                    >
                      LATENCY
                    </span>

                    <span
                      className="
                        text-cyan-400
                        font-black
                      "
                    >
                      {
                        node.latency
                      }
                      ms
                    </span>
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