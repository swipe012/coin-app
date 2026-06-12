"use client";

import {
  useEffect,
  useState,
} from "react";

type Engine = {
  name: string;

  latency: number;

  executions: number;

  success: number;

  slippage: number;

  status:
    | "ONLINE"
    | "OPTIMIZING"
    | "STABLE";
};

export default function AIExecutionControlTower() {
  const [engines, setEngines] =
    useState<
      Engine[]
    >([]);

  useEffect(() => {
    const names = [
      "MARKET EXECUTOR",
      "HFT ENGINE",
      "SMART ROUTER",
      "LIQUIDITY CORE",
      "AI ORDER ENGINE",
      "SLIPPAGE DEFENDER",
    ];

    const generate =
      () => {
        const next: Engine[] =
          names.map(
            (name) => ({
              name,

              latency:
                Number(
                  (
                    1 +
                    Math.random() *
                      12
                  ).toFixed(1)
                ),

              executions:
                Math.floor(
                  500 +
                    Math.random() *
                      12000
                ),

              success:
                Number(
                  (
                    88 +
                    Math.random() *
                      11
                  ).toFixed(1)
                ),

              slippage:
                Number(
                  (
                    Math.random() *
                    0.25
                  ).toFixed(3)
                ),

              status:
                Math.random() >
                0.7
                  ? "OPTIMIZING"
                  : Math.random() >
                      0.5
                    ? "STABLE"
                    : "ONLINE",
            })
          );

        setEngines(next);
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
          top-[-140px]
          right-[-140px]
          w-[340px]
          h-[340px]
          rounded-full
          bg-emerald-500/10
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
            EXECUTION CONTROL TOWER
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            LOW LATENCY
            EXECUTION SYSTEM
          </div>
        </div>

        <div
          className="
            px-5
            py-3
            rounded-2xl
            bg-emerald-500
            text-black
            font-black
          "
        >
          ACTIVE ENGINES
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
        {engines.map(
          (
            engine,
            index
          ) => {
            const latencyColor =
              engine.latency <=
              4
                ? "text-green-400"
                : engine.latency <=
                    8
                  ? "text-yellow-400"
                  : "text-red-400";

            const statusColor =
              engine.status ===
              "ONLINE"
                ? "bg-green-500 text-black"
                : engine.status ===
                    "OPTIMIZING"
                  ? "bg-yellow-500 text-black"
                  : "bg-cyan-500 text-black";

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
                        engine.name
                      }
                    </div>

                    <div
                      className="
                        text-zinc-500
                        mt-1
                      "
                    >
                      EXECUTION NODE
                    </div>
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
                    {
                      engine.status
                    }
                  </div>
                </div>

                <div
                  className="
                    grid
                    grid-cols-2
                    gap-4
                  "
                >
                  <MetricBox
                    title="LATENCY"
                    value={`${engine.latency}ms`}
                    color={
                      latencyColor
                    }
                  />

                  <MetricBox
                    title="SUCCESS"
                    value={`${engine.success}%`}
                    color="text-green-400"
                  />

                  <MetricBox
                    title="EXECUTIONS"
                    value={engine.executions.toLocaleString()}
                    color="text-cyan-400"
                  />

                  <MetricBox
                    title="SLIPPAGE"
                    value={`${engine.slippage}%`}
                    color="text-yellow-400"
                  />
                </div>

                <div
                  className="
                    mt-5
                    h-3
                    rounded-full
                    bg-zinc-800
                    overflow-hidden
                  "
                >
                  <div
                    className="
                      h-full
                      bg-emerald-400
                    "
                    style={{
                      width: `${engine.success}%`,
                    }}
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

function MetricBox({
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
        rounded-2xl
        border
        border-zinc-800
        bg-zinc-950/70
        p-4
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
        className={`
          mt-2
          text-2xl
          font-black
          ${color}
        `}
      >
        {value}
      </div>
    </div>
  );
}