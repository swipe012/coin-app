"use client";

import {
  useEffect,
  useState,
} from "react";

export default function AIEngineCore() {
  const [engine, setEngine] =
    useState({
      cpu: 0,
      memory: 0,
      latency: 0,
      aiScore: 0,
      executions: 0,
      signals: 0,
    });

  useEffect(() => {
    const update = () => {
      setEngine({
        cpu: Math.floor(
          20 +
            Math.random() * 70
        ),

        memory:
          Math.floor(
            30 +
              Math.random() * 60
          ),

        latency:
          Math.floor(
            5 +
              Math.random() * 20
          ),

        aiScore:
          Math.floor(
            80 +
              Math.random() * 19
          ),

        executions:
          Math.floor(
            500 +
              Math.random() * 3000
          ),

        signals:
          Math.floor(
            50 +
              Math.random() * 300
          ),
      });
    };

    update();

    const interval =
      setInterval(
        update,
        1800
      );

    return () =>
      clearInterval(
        interval
      );
  }, []);

  const stats = [
    {
      label:
        "CPU LOAD",
      value:
        engine.cpu,
      suffix: "%",
      color:
        "from-red-400 to-orange-500",
    },

    {
      label:
        "MEMORY",
      value:
        engine.memory,
      suffix: "%",
      color:
        "from-blue-400 to-cyan-500",
    },

    {
      label:
        "LATENCY",
      value:
        engine.latency,
      suffix: "ms",
      color:
        "from-yellow-400 to-orange-400",
    },

    {
      label:
        "AI SCORE",
      value:
        engine.aiScore,
      suffix: "%",
      color:
        "from-green-400 to-emerald-500",
    },
  ];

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
          top-[-120px]
          left-[-120px]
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
            AI ENGINE CORE
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            REALTIME ENGINE STATUS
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
        {stats.map(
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
                bg-black/20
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
                    font-bold
                  "
                >
                  {
                    item.label
                  }
                </div>

                <div
                  className="
                    text-3xl
                    font-black
                  "
                >
                  {
                    item.value
                  }

                  <span
                    className="
                      text-lg
                      text-zinc-500
                      ml-1
                    "
                  >
                    {
                      item.suffix
                    }
                  </span>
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
                      Number(
                        item.value
                      ),
                      100
                    )}%`,
                  }}
                />
              </div>
            </div>
          )
        )}
      </div>

      {/* footer */}

      <div
        className="
          relative
          z-10
          mt-8
          grid
          grid-cols-2
          gap-5
        "
      >
        <div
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
              text-zinc-500
              text-sm
              font-bold
            "
          >
            EXECUTIONS TODAY
          </div>

          <div
            className="
              mt-3
              text-5xl
              font-black
            "
          >
            {
              engine.executions
            }
          </div>
        </div>

        <div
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
              text-zinc-500
              text-sm
              font-bold
            "
          >
            AI SIGNALS
          </div>

          <div
            className="
              mt-3
              text-5xl
              font-black
            "
          >
            {
              engine.signals
            }
          </div>
        </div>
      </div>
    </div>
  );
}