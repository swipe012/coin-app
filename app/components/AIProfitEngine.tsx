"use client";

import {
  useEffect,
  useState,
} from "react";

export default function AIProfitEngine() {
  const [
    hourlyProfit,
    setHourlyProfit,
  ] = useState(0);

  const [
    dailyProfit,
    setDailyProfit,
  ] = useState(0);

  const [
    monthlyProfit,
    setMonthlyProfit,
  ] = useState(0);

  const [
    aiAccuracy,
    setAiAccuracy,
  ] = useState(0);

  useEffect(() => {
    const update = () => {
      setHourlyProfit(
        Number(
          (
            Math.random() * 4
          ).toFixed(2)
        )
      );

      setDailyProfit(
        Number(
          (
            Math.random() * 18
          ).toFixed(2)
        )
      );

      setMonthlyProfit(
        Number(
          (
            20 +
            Math.random() * 80
          ).toFixed(2)
        )
      );

      setAiAccuracy(
        Math.floor(
          65 +
            Math.random() * 30
        )
      );
    };

    update();

    const interval =
      setInterval(
        update,
        3000
      );

    return () =>
      clearInterval(
        interval
      );
  }, []);

  const stats = [
    {
      title:
        "1H PROFIT",
      value: `${hourlyProfit}%`,
      color:
        "text-green-400",
      bg:
        "bg-green-500/10",
    },

    {
      title:
        "24H PROFIT",
      value: `${dailyProfit}%`,
      color:
        "text-cyan-400",
      bg:
        "bg-cyan-500/10",
    },

    {
      title:
        "30D PROFIT",
      value: `${monthlyProfit}%`,
      color:
        "text-yellow-400",
      bg:
        "bg-yellow-500/10",
    },

    {
      title:
        "AI ACCURACY",
      value: `${aiAccuracy}%`,
      color:
        "text-purple-400",
      bg:
        "bg-purple-500/10",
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
          bottom-[-140px]
          right-[-140px]
          w-[280px]
          h-[280px]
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
            AI PROFIT ENGINE
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            REALTIME PERFORMANCE
            ANALYTICS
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
          grid
          grid-cols-1
          md:grid-cols-2
          xl:grid-cols-4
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
              className={`
                rounded-3xl
                border
                border-zinc-800
                ${item.bg}
                p-5
              `}
            >
              <div
                className="
                  text-zinc-500
                  text-sm
                  font-bold
                "
              >
                {item.title}
              </div>

              <div
                className={`
                  mt-4
                  text-5xl
                  font-black
                  ${item.color}
                `}
              >
                {item.value}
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
            flex
            items-center
            justify-between
            flex-wrap
            gap-4
          "
        >
          <div>
            <div
              className="
                text-zinc-500
                text-sm
              "
            >
              AI STATUS
            </div>

            <div
              className="
                text-2xl
                font-black
                mt-2
              "
            >
              AI IS CURRENTLY
              OPTIMIZING
              MARKET POSITIONS
            </div>
          </div>

          <button
            className="
              px-8
              py-4
              rounded-2xl
              bg-green-500
              text-black
              font-black
              hover:scale-105
              transition-all
            "
          >
            VIEW FULL REPORT
          </button>
        </div>
      </div>
    </div>
  );
}