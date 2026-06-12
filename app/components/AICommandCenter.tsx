"use client";

import {
  useEffect,
  useState,
} from "react";

export default function AICommandCenter() {
  const [data, setData] =
    useState({
      cpu: 0,
      memory: 0,
      ai: 0,
      latency: 0,
      confidence: 0,
    });

  useEffect(() => {
    const update = () => {
      setData({
        cpu: Math.floor(
          20 +
            Math.random() *
              70
        ),

        memory:
          Math.floor(
            30 +
              Math.random() *
                60
          ),

        ai: Math.floor(
          75 +
            Math.random() *
              24
        ),

        latency:
          Math.floor(
            5 +
              Math.random() *
                20
          ),

        confidence:
          Math.floor(
            70 +
              Math.random() *
                29
          ),
      });
    };

    update();

    const interval =
      setInterval(
        update,
        1400
      );

    return () =>
      clearInterval(
        interval
      );
  }, []);

  const stats = [
    {
      label: "CPU",
      value: data.cpu,
      suffix: "%",
      color:
        "from-cyan-400 to-blue-500",
    },

    {
      label: "MEMORY",
      value: data.memory,
      suffix: "%",
      color:
        "from-purple-400 to-pink-500",
    },

    {
      label: "AI ENGINE",
      value: data.ai,
      suffix: "%",
      color:
        "from-green-400 to-emerald-500",
    },

    {
      label: "LATENCY",
      value: data.latency,
      suffix: "ms",
      color:
        "from-yellow-400 to-orange-500",
    },

    {
      label: "CONFIDENCE",
      value:
        data.confidence,
      suffix: "%",
      color:
        "from-red-400 to-rose-500",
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
          right-[-120px]
          top-[-120px]
          w-[280px]
          h-[280px]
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
            AI COMMAND CENTER
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            SYSTEM CORE MONITOR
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

      {/* stats */}

      <div
        className="
          relative
          z-10
          grid
          grid-cols-1
          md:grid-cols-2
          xl:grid-cols-5
          gap-4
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
                bg-black/30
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
                    text-zinc-500
                    text-sm
                    font-bold
                  "
                >
                  {
                    item.label
                  }
                </div>

                <div
                  className="
                    w-2
                    h-2
                    rounded-full
                    bg-green-400
                    animate-pulse
                  "
                />
              </div>

              <div
                className="
                  mt-5
                  text-5xl
                  font-black
                "
              >
                {
                  item.value
                }
                <span
                  className="
                    text-2xl
                    text-zinc-500
                    ml-1
                  "
                >
                  {
                    item.suffix
                  }
                </span>
              </div>

              {/* progress */}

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