"use client";

import {
  useEffect,
  useState,
} from "react";

export default function AIProfitForecast() {
  const [forecast, setForecast] =
    useState({
      daily: 0,
      weekly: 0,
      monthly: 0,
      winRate: 0,
    });

  useEffect(() => {
    const update = () => {
      setForecast({
        daily: Number(
          (
            Math.random() *
              8 +
            1
          ).toFixed(2)
        ),

        weekly: Number(
          (
            Math.random() *
              20 +
            5
          ).toFixed(2)
        ),

        monthly: Number(
          (
            Math.random() *
              60 +
            20
          ).toFixed(2)
        ),

        winRate:
          Math.floor(
            68 +
              Math.random() *
                25
          ),
      });
    };

    update();

    const interval =
      setInterval(
        update,
        2500
      );

    return () =>
      clearInterval(
        interval
      );
  }, []);

  const cards = [
    {
      title:
        "DAILY EXPECTED",
      value:
        forecast.daily,
      suffix: "%",
      color:
        "from-cyan-400 to-blue-500",
    },

    {
      title:
        "WEEKLY TARGET",
      value:
        forecast.weekly,
      suffix: "%",
      color:
        "from-green-400 to-emerald-500",
    },

    {
      title:
        "MONTHLY RETURN",
      value:
        forecast.monthly,
      suffix: "%",
      color:
        "from-orange-400 to-red-500",
    },

    {
      title:
        "WIN RATE",
      value:
        forecast.winRate,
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
          top-[-120px]
          right-[-120px]
          w-[260px]
          h-[260px]
          rounded-full
          bg-blue-500/10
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
            AI PROFIT FORECAST
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            MACHINE LEARNING EXPECTATION MODEL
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
          LIVE AI
        </div>
      </div>

      {/* cards */}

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
        {cards.map(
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
                p-6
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
                  item.title
                }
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

              {/* bar */}

              <div
                className="
                  mt-5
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