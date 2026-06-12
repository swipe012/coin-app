"use client";

import {
  useEffect,
  useState,
} from "react";

export default function AIRiskManager() {
  const [risk, setRisk] =
    useState({
      exposure: 0,
      leverage: 0,
      drawdown: 0,
      stability: 0,
      safety: 0,
    });

  useEffect(() => {
    const update = () => {
      setRisk({
        exposure:
          Math.floor(
            30 +
              Math.random() *
                50
          ),

        leverage:
          Number(
            (
              1 +
              Math.random() *
                4
            ).toFixed(1)
          ),

        drawdown:
          Number(
            (
              Math.random() *
              6
            ).toFixed(2)
          ),

        stability:
          Math.floor(
            70 +
              Math.random() *
                25
          ),

        safety:
          Math.floor(
            75 +
              Math.random() *
                20
          ),
      });
    };

    update();

    const interval =
      setInterval(
        update,
        2200
      );

    return () =>
      clearInterval(
        interval
      );
  }, []);

  const rows = [
    {
      title:
        "MARKET EXPOSURE",
      value:
        risk.exposure,
      suffix: "%",
      color:
        "from-red-400 to-orange-500",
    },

    {
      title:
        "AI LEVERAGE",
      value:
        risk.leverage,
      suffix: "x",
      color:
        "from-cyan-400 to-blue-500",
    },

    {
      title:
        "MAX DRAWDOWN",
      value:
        risk.drawdown,
      suffix: "%",
      color:
        "from-yellow-400 to-orange-400",
    },

    {
      title:
        "SYSTEM STABILITY",
      value:
        risk.stability,
      suffix: "%",
      color:
        "from-green-400 to-emerald-500",
    },

    {
      title:
        "SAFETY SCORE",
      value:
        risk.safety,
      suffix: "%",
      color:
        "from-purple-400 to-pink-500",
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
          left-[-120px]
          bottom-[-120px]
          w-[260px]
          h-[260px]
          rounded-full
          bg-red-500/10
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
            AI RISK MANAGER
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            REALTIME CAPITAL PROTECTION SYSTEM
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
          SAFE MODE
        </div>
      </div>

      {/* list */}

      <div
        className="
          relative
          z-10
          space-y-5
        "
      >
        {rows.map(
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
                    item.title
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

              {/* progress */}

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
                      ) * 10,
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