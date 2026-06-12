"use client";

import {
  useEffect,
  useState,
} from "react";

type DefenseNode = {
  node: string;

  firewall: number;

  spoofing: number;

  fakeVolume: number;

  whaleAttack: number;

  aiResponse:
    | "COUNTER"
    | "SCAN"
    | "LOCK";

  security:
    | "SAFE"
    | "WARNING"
    | "CRITICAL";
};

export default function AIQuantumDefense() {
  const [nodes, setNodes] =
    useState<
      DefenseNode[]
    >([]);

  useEffect(() => {
    const names = [
      "ORDERBOOK",
      "WHALE FLOW",
      "LIQUIDATION",
      "FAKE VOLUME",
      "MARKET MAKER",
      "HFT SHIELD",
      "AI CORE",
      "NETWORK",
    ];

    const generate =
      () => {
        const next: DefenseNode[] =
          names.map(
            (node) => {
              const spoofing =
                Math.floor(
                  Math.random() *
                    100
                );

              const whaleAttack =
                Math.floor(
                  Math.random() *
                    100
                );

              const fakeVolume =
                Math.floor(
                  Math.random() *
                    100
                );

              const firewall =
                Math.floor(
                  50 +
                    Math.random() *
                      50
                );

              let security:
                | "SAFE"
                | "WARNING"
                | "CRITICAL" =
                "SAFE";

              if (
                spoofing >=
                  70 ||
                whaleAttack >=
                  70
              ) {
                security =
                  "CRITICAL";
              } else if (
                spoofing >=
                  40 ||
                whaleAttack >=
                  40
              ) {
                security =
                  "WARNING";
              }

              return {
                node,

                firewall,

                spoofing,

                fakeVolume,

                whaleAttack,

                aiResponse:
                  security ===
                  "CRITICAL"
                    ? "LOCK"
                    : security ===
                        "WARNING"
                      ? "SCAN"
                      : "COUNTER",

                security,
              };
            }
          );

        setNodes(next);
      };

    generate();

    const interval =
      setInterval(
        generate,
        1400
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
          left-[-180px]
          top-[-180px]
          w-[420px]
          h-[420px]
          rounded-full
          bg-blue-500/10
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
            QUANTUM DEFENSE
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            AI SECURITY
            SHIELD SYSTEM
          </div>
        </div>

        <div
          className="
            px-5
            py-3
            rounded-2xl
            bg-blue-500
            text-white
            font-black
          "
        >
          DEFENSE ONLINE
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
                      item.node
                    }
                  </div>

                  <div
                    className="
                      text-zinc-500
                      mt-1
                    "
                  >
                    AI RESPONSE :
                    {" "}
                    {
                      item.aiResponse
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
                    ${
                      item.security ===
                      "SAFE"
                        ? "bg-green-500 text-black"
                        : item.security ===
                            "WARNING"
                          ? "bg-yellow-400 text-black"
                          : "bg-red-500 text-white"
                    }
                  `}
                >
                  {
                    item.security
                  }
                </div>
              </div>

              <div
                className="
                  space-y-4
                "
              >
                <Metric
                  title="FIREWALL"
                  value={
                    item.firewall
                  }
                  color="bg-blue-400"
                />

                <Metric
                  title="SPOOFING"
                  value={
                    item.spoofing
                  }
                  color="bg-red-400"
                />

                <Metric
                  title="FAKE VOLUME"
                  value={
                    item.fakeVolume
                  }
                  color="bg-pink-400"
                />

                <Metric
                  title="WHALE ATTACK"
                  value={
                    item.whaleAttack
                  }
                  color="bg-orange-400"
                />
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}

function Metric({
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