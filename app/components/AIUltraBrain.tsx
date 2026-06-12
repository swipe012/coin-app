"use client";

import {
  useEffect,
  useState,
} from "react";

type BrainNode = {
  name: string;

  activity: number;

  efficiency: number;

  decision: string;

  load: number;

  state:
    | "ANALYZING"
    | "PREDICTING"
    | "EXECUTING";
};

export default function AIUltraBrain() {
  const [nodes, setNodes] =
    useState<
      BrainNode[]
    >([]);

  useEffect(() => {
    const names = [
      "MARKET AI",
      "TREND AI",
      "ORDERFLOW AI",
      "WHALE AI",
      "HFT AI",
      "RISK AI",
      "MACRO AI",
      "LIQUIDITY AI",
    ];

    const decisions = [
      "LONG BIAS",
      "SHORT BIAS",
      "WAITING",
      "REVERSAL DETECTED",
      "BREAKOUT READY",
      "LIQUIDITY SWEEP",
    ];

    const generate =
      () => {
        const next: BrainNode[] =
          names.map(
            (name) => ({
              name,

              activity:
                Math.floor(
                  60 +
                    Math.random() *
                      40
                ),

              efficiency:
                Number(
                  (
                    85 +
                    Math.random() *
                      14
                  ).toFixed(1)
                ),

              decision:
                decisions[
                  Math.floor(
                    Math.random() *
                      decisions.length
                  )
                ],

              load:
                Math.floor(
                  30 +
                    Math.random() *
                      70
                ),

              state:
                Math.random() >
                0.66
                  ? "EXECUTING"
                  : Math.random() >
                      0.5
                    ? "PREDICTING"
                    : "ANALYZING",
            })
          );

        setNodes(next);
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
          left-[-140px]
          top-[-140px]
          w-[340px]
          h-[340px]
          rounded-full
          bg-violet-500/10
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
            AI ULTRA BRAIN
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            MULTI AGENT
            DECISION SYSTEM
          </div>
        </div>

        <div
          className="
            px-5
            py-3
            rounded-2xl
            bg-violet-500
            text-white
            font-black
          "
        >
          ACTIVE AI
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
        {nodes.map(
          (
            node,
            index
          ) => {
            const stateColor =
              node.state ===
              "EXECUTING"
                ? "bg-green-500 text-black"
                : node.state ===
                    "PREDICTING"
                  ? "bg-cyan-500 text-black"
                  : "bg-yellow-500 text-black";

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
                    mb-6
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
                        node.name
                      }
                    </div>

                    <div
                      className="
                        text-zinc-500
                        mt-1
                      "
                    >
                      {
                        node.decision
                      }
                    </div>
                  </div>

                  <div
                    className={`
                      px-3
                      py-1
                      rounded-xl
                      text-xs
                      font-black
                      ${stateColor}
                    `}
                  >
                    {
                      node.state
                    }
                  </div>
                </div>

                <div
                  className="
                    space-y-4
                  "
                >
                  <Progress
                    title="AI ACTIVITY"
                    value={
                      node.activity
                    }
                    color="bg-violet-400"
                  />

                  <Progress
                    title="EFFICIENCY"
                    value={
                      node.efficiency
                    }
                    color="bg-green-400"
                  />

                  <Progress
                    title="CPU LOAD"
                    value={
                      node.load
                    }
                    color="bg-cyan-400"
                  />
                </div>
              </div>
            );
          }
        )}
      </div>
    </div>
  );
}

function Progress({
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
          flex
          items-center
          justify-between
          mb-2
        "
      >
        <div
          className="
            text-zinc-500
            text-sm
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