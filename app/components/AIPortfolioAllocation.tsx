"use client";

import {
  useEffect,
  useState,
} from "react";

export default function AIPortfolioAllocation() {
  const [items, setItems] =
    useState<any[]>([]);

  useEffect(() => {
    const names = [
      "BTC",
      "ETH",
      "SOL",
      "XRP",
      "DOGE",
      "SEI",
      "PEPE",
    ];

    const generate = () => {
      const raw =
        names.map(
          (name) => ({
            name,

            value:
              Math.random() *
              100,
          })
        );

      const total =
        raw.reduce(
          (
            acc,
            cur
          ) =>
            acc +
            cur.value,
          0
        );

      return raw.map(
        (item) => ({
          ...item,

          percent:
            Number(
              (
                (item.value /
                  total) *
                100
              ).toFixed(1)
            ),
        })
      );
    };

    setItems(
      generate()
    );

    const interval =
      setInterval(() => {
        setItems(
          generate()
        );
      }, 3000);

    return () =>
      clearInterval(
        interval
      );
  }, []);

  const colors = [
    "from-orange-400 to-yellow-400",
    "from-cyan-400 to-blue-500",
    "from-purple-400 to-pink-500",
    "from-green-400 to-emerald-500",
    "from-red-400 to-rose-500",
    "from-indigo-400 to-violet-500",
    "from-yellow-400 to-orange-500",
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
          bottom-[-120px]
          w-[260px]
          h-[260px]
          rounded-full
          bg-indigo-500/10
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
            AI PORTFOLIO
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            DYNAMIC CAPITAL ALLOCATION
          </div>
        </div>

        <div
          className="
            px-5
            py-3
            rounded-2xl
            bg-indigo-500
            text-white
            font-black
          "
        >
          AUTO REBALANCE
        </div>
      </div>

      {/* allocation */}

      <div
        className="
          relative
          z-10
          space-y-5
        "
      >
        {items.map(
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
                    text-2xl
                    font-black
                  "
                >
                  {
                    item.name
                  }
                </div>

                <div
                  className="
                    text-3xl
                    font-black
                    text-white
                  "
                >
                  {
                    item.percent
                  }
                  %
                </div>
              </div>

              {/* progress */}

              <div
                className="
                  h-5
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
                    ${
                      colors[
                        index %
                          colors.length
                      ]
                    }
                  `}
                  style={{
                    width: `${item.percent}%`,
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