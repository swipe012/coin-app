"use client";

import {
  useEffect,
  useState,
} from "react";

type Analytics = {
  totalPnL: number;

  dailyPnL: number;

  weeklyPnL: number;

  monthlyPnL: number;

  accuracy: number;

  winRate: number;

  sharpe: number;

  maxDrawdown: number;
};

export default function AIProfitAnalytics() {
  const [stats, setStats] =
    useState<Analytics>({
      totalPnL: 0,
      dailyPnL: 0,
      weeklyPnL: 0,
      monthlyPnL: 0,
      accuracy: 0,
      winRate: 0,
      sharpe: 0,
      maxDrawdown: 0,
    });

  useEffect(() => {
    const generate =
      () => {
        setStats({
          totalPnL:
            Number(
              (
                120 +
                Math.random() *
                  300
              ).toFixed(2)
            ),

          dailyPnL:
            Number(
              (
                Math.random() *
                  12 -
                2
              ).toFixed(2)
            ),

          weeklyPnL:
            Number(
              (
                10 +
                Math.random() *
                  25
              ).toFixed(2)
            ),

          monthlyPnL:
            Number(
              (
                35 +
                Math.random() *
                  80
              ).toFixed(2)
            ),

          accuracy:
            Number(
              (
                70 +
                Math.random() *
                  25
              ).toFixed(1)
            ),

          winRate:
            Number(
              (
                60 +
                Math.random() *
                  35
              ).toFixed(1)
            ),

          sharpe:
            Number(
              (
                1 +
                Math.random() *
                  4
              ).toFixed(2)
            ),

          maxDrawdown:
            Number(
              (
                Math.random() *
                12
              ).toFixed(2)
            ),
        });
      };

    generate();

    const interval =
      setInterval(
        generate,
        2000
      );

    return () =>
      clearInterval(
        interval
      );
  }, []);

  const cards = [
    {
      title:
        "TOTAL RETURN",

      value: `+${stats.totalPnL}%`,

      color:
        "bg-green-500 text-black",
    },

    {
      title:
        "TODAY",

      value: `${
        stats.dailyPnL >=
        0
          ? "+"
          : ""
      }${stats.dailyPnL}%`,

      color:
        stats.dailyPnL >=
        0
          ? "bg-emerald-500 text-black"
          : "bg-red-500 text-white",
    },

    {
      title:
        "WEEKLY",

      value: `+${stats.weeklyPnL}%`,

      color:
        "bg-cyan-500 text-black",
    },

    {
      title:
        "MONTHLY",

      value: `+${stats.monthlyPnL}%`,

      color:
        "bg-purple-500 text-white",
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
      <div
        className="
          absolute
          top-[-100px]
          right-[-100px]
          w-[280px]
          h-[280px]
          rounded-full
          bg-green-500/10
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
            PROFIT ANALYTICS
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            AI PERFORMANCE
            EVALUATION SYSTEM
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
          LIVE METRICS
        </div>
      </div>

      <div
        className="
          relative
          z-10
          grid
          grid-cols-1
          md:grid-cols-2
          xl:grid-cols-4
          gap-5
          mb-8
        "
      >
        {cards.map(
          (
            card,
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
                  text-zinc-500
                  font-bold
                "
              >
                {
                  card.title
                }
              </div>

              <div
                className={`
                  mt-4
                  inline-flex
                  px-4
                  py-2
                  rounded-2xl
                  text-3xl
                  font-black
                  ${card.color}
                `}
              >
                {
                  card.value
                }
              </div>
            </div>
          )
        )}
      </div>

      <div
        className="
          relative
          z-10
          grid
          grid-cols-1
          xl:grid-cols-4
          gap-5
        "
      >
        <MetricCard
          title="AI ACCURACY"
          value={`${stats.accuracy}%`}
          width={
            stats.accuracy
          }
          color="bg-cyan-400"
        />

        <MetricCard
          title="WIN RATE"
          value={`${stats.winRate}%`}
          width={
            stats.winRate
          }
          color="bg-green-400"
        />

        <MetricCard
          title="SHARPE RATIO"
          value={`${stats.sharpe}`}
          width={
            stats.sharpe *
            20
          }
          color="bg-purple-400"
        />

        <MetricCard
          title="MAX DRAWDOWN"
          value={`${stats.maxDrawdown}%`}
          width={
            stats.maxDrawdown *
            8
          }
          color="bg-red-400"
        />
      </div>
    </div>
  );
}

function MetricCard({
  title,
  value,
  width,
  color,
}: {
  title: string;

  value: string;

  width: number;

  color: string;
}) {
  return (
    <div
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
          text-zinc-500
          font-bold
        "
      >
        {title}
      </div>

      <div
        className="
          text-4xl
          font-black
          mt-3
        "
      >
        {value}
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
          className={`
            h-full
            ${color}
          `}
          style={{
            width: `${Math.min(
              width,
              100
            )}%`,
          }}
        />
      </div>
    </div>
  );
}