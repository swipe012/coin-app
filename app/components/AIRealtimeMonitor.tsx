"use client";

import {
  useEffect,
  useState,
} from "react";

export default function AIRealtimeMonitor() {
  const [cpu, setCpu] =
    useState(45);

  const [gpu, setGpu] =
    useState(62);

  const [memory, setMemory] =
    useState(58);

  const [network, setNetwork] =
    useState(91);

  const [latency, setLatency] =
    useState(12);

  useEffect(() => {
    const update = () => {
      setCpu(
        Math.floor(
          20 +
            Math.random() * 70
        )
      );

      setGpu(
        Math.floor(
          30 +
            Math.random() * 60
        )
      );

      setMemory(
        Math.floor(
          40 +
            Math.random() * 50
        )
      );

      setNetwork(
        Math.floor(
          70 +
            Math.random() * 30
        )
      );

      setLatency(
        Math.floor(
          5 +
            Math.random() * 20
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

  const rows = [
    {
      label:
        "CPU LOAD",
      value: cpu,
      color:
        "from-red-400 to-orange-500",
    },

    {
      label:
        "GPU LOAD",
      value: gpu,
      color:
        "from-purple-400 to-pink-500",
    },

    {
      label:
        "MEMORY",
      value: memory,
      color:
        "from-cyan-400 to-blue-500",
    },

    {
      label:
        "NETWORK",
      value: network,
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
          right-[-120px]
          w-[260px]
          h-[260px]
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
            REALTIME MONITOR
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            AI SERVER HEALTH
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
          ONLINE
        </div>
      </div>

      {/* stats */}

      <div
        className="
          relative
          z-10
          space-y-5
        "
      >
        {rows.map(
          (
            row,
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
                    row.label
                  }
                </div>

                <div
                  className="
                    text-3xl
                    font-black
                  "
                >
                  {
                    row.value
                  }
                  %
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
                    ${row.color}
                  `}
                  style={{
                    width: `${row.value}%`,
                  }}
                />
              </div>
            </div>
          )
        )}
      </div>

      {/* latency */}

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
        "
      >
        <div
          className="
            text-zinc-500
            text-sm
            font-bold
          "
        >
          API LATENCY
        </div>

        <div
          className="
            mt-3
            text-5xl
            font-black
            text-cyan-400
          "
        >
          {latency}ms
        </div>
      </div>
    </div>
  );
}