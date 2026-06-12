"use client";

import {
  useEffect,
  useState,
} from "react";

export default function RealtimeAIHud() {
  const [cpu, setCpu] =
    useState(0);

  const [memory, setMemory] =
    useState(0);

  const [accuracy, setAccuracy] =
    useState(0);

  const [latency, setLatency] =
    useState(0);

  useEffect(() => {
    const update = () => {
      setCpu(
        Math.floor(
          20 +
            Math.random() *
              60
        )
      );

      setMemory(
        Math.floor(
          30 +
            Math.random() *
              50
        )
      );

      setAccuracy(
        Math.floor(
          70 +
            Math.random() *
              29
        )
      );

      setLatency(
        Math.floor(
          5 +
            Math.random() *
              25
        )
      );
    };

    update();

    const interval =
      setInterval(
        update,
        1500
      );

    return () =>
      clearInterval(
        interval
      );
  }, []);

  const metrics = [
    {
      label: "CPU LOAD",
      value: cpu,
      suffix: "%",
      color:
        "from-cyan-400 to-blue-500",
    },

    {
      label: "MEMORY",
      value: memory,
      suffix: "%",
      color:
        "from-purple-400 to-pink-500",
    },

    {
      label: "AI ACCURACY",
      value: accuracy,
      suffix: "%",
      color:
        "from-green-400 to-emerald-500",
    },

    {
      label: "LATENCY",
      value: latency,
      suffix: "ms",
      color:
        "from-yellow-400 to-orange-500",
    },
  ];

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
          top-[-120px]
          w-[260px]
          h-[260px]
          rounded-full
          bg-cyan-500/10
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
            AI HUD
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            REALTIME ENGINE
            TELEMETRY
          </div>
        </div>

        <div
          className="
            px-5
            py-3
            rounded-2xl
            bg-cyan-500
            text-black
            font-black
          "
        >
          ONLINE
        </div>
      </div>

      {/* metrics */}

      <div
        className="
          relative
          z-10
          grid
          grid-cols-1
          md:grid-cols-2
          gap-5
        "
      >
        {metrics.map(
          (
            item,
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
                  items-center
                  justify-between
                  mb-4
                "
              >
                <div
                  className="
                    text-zinc-400
                    text-sm
                    font-bold
                  "
                >
                  {item.label}
                </div>

                <div
                  className="
                    text-3xl
                    font-black
                  "
                >
                  {item.value}
                  {item.suffix}
                </div>
              </div>

              <div
                className="
                  h-4
                  rounded-full
                  bg-zinc-800
                  overflow-hidden
                "
              >
                <div
                  className={`
                    h-full
                    rounded-full
                    bg-gradient-to-r
                    ${item.color}
                  `}
                  style={{
                    width: `${Math.min(
                      item.value,
                      100
                    )}%`,
                  }}
                />
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}