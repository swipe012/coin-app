"use client";

import {
  useEffect,
  useState,
} from "react";

type CollapseNode = {
  layer: string;

  collapseRate: number;

  anomaly: number;

  stability: number;

  recovery: number;

  state:
    | "STABLE"
    | "COLLAPSING"
    | "RECOVERING";

  bias:
    | "LONG"
    | "SHORT";
};

export default function AIRealityCollapse() {
  const [rows, setRows] =
    useState<
      CollapseNode[]
    >([]);

  useEffect(() => {
    const layers = [
      "MARKET REALITY",
      "ORDERBOOK CORE",
      "WHALE NETWORK",
      "QUANTUM FLOW",
      "SHADOW MATRIX",
      "SMART MONEY",
      "VOLATILITY GRID",
      "AI SYNTHESIS",
    ];

    const generate =
      () => {
        const next: CollapseNode[] =
          layers.map(
            (
              layer
            ) => {
              const collapseRate =
                Math.floor(
                  Math.random() *
                    100
                );

              const anomaly =
                Math.floor(
                  Math.random() *
                    100
                );

              const stability =
                Math.floor(
                  40 +
                    Math.random() *
                      60
                );

              const recovery =
                Math.floor(
                  30 +
                    Math.random() *
                      70
                );

              let state:
                | "STABLE"
                | "COLLAPSING"
                | "RECOVERING" =
                "STABLE";

              if (
                collapseRate >=
                70
              ) {
                state =
                  "COLLAPSING";
              } else if (
                recovery >=
                  75 &&
                collapseRate <=
                  40
              ) {
                state =
                  "RECOVERING";
              }

              return {
                layer,

                collapseRate,

                anomaly,

                stability,

                recovery,

                state,

                bias:
                  Math.random() >
                  0.5
                    ? "LONG"
                    : "SHORT",
              };
            }
          );

        next.sort(
          (a, b) =>
            b.anomaly -
            a.anomaly
        );

        setRows(next);
      };

    generate();

    const interval =
      setInterval(
        generate,
        1000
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
          bottom-[-180px]
          left-[-180px]
          w-[420px]
          h-[420px]
          rounded-full
          bg-red-500/10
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
            REALITY COLLAPSE
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            MARKET DISTORTION DETECTION ENGINE
          </div>
        </div>

        <div
          className="
            px-5
            py-3
            rounded-2xl
            bg-red-500
            text-white
            font-black
          "
        >
          COLLAPSE AI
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
                      row.layer
                    }
                  </div>

                  <div
                    className={`
                      mt-2
                      text-sm
                      font-black
                      ${
                        row.bias ===
                        "LONG"
                          ? "text-green-400"
                          : "text-red-400"
                      }
                    `}
                  >
                    {row.bias}
                  </div>
                </div>

                <div
                  className={`
                    px-4
                    py-2
                    rounded-xl
                    text-xs
                    font-black
                    ${
                      row.state ===
                      "STABLE"
                        ? "bg-green-500 text-black"
                        : row.state ===
                            "RECOVERING"
                          ? "bg-cyan-400 text-black"
                          : "bg-red-500 text-white"
                    }
                  `}
                >
                  {row.state}
                </div>
              </div>

              <Metric
                title="COLLAPSE RATE"
                value={
                  row.collapseRate
                }
                color="bg-red-400"
              />

              <Metric
                title="ANOMALY"
                value={
                  row.anomaly
                }
                color="bg-orange-400"
              />

              <Metric
                title="STABILITY"
                value={
                  row.stability
                }
                color="bg-green-400"
              />

              <Metric
                title="RECOVERY"
                value={
                  row.recovery
                }
                color="bg-cyan-400"
              />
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
    <div className="mb-4">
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
            text-sm
            text-zinc-500
            font-bold
          "
        >
          {title}
        </div>

        <div className="font-black">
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