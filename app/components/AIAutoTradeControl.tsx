"use client";

import {
  useEffect,
  useState,
} from "react";

export default function AIAutoTradeControl() {
  const [autoBuy, setAutoBuy] =
    useState(true);

  const [
    autoSell,
    setAutoSell,
  ] = useState(true);

  const [
    trailingStop,
    setTrailingStop,
  ] = useState(true);

  const [
    aiDefense,
    setAiDefense,
  ] = useState(true);

  const [
    activeTrades,
    setActiveTrades,
  ] = useState(4);

  const [
    winRate,
    setWinRate,
  ] = useState(71);

  useEffect(() => {
    const update = () => {
      setActiveTrades(
        Math.floor(
          1 +
            Math.random() * 8
        )
      );

      setWinRate(
        Math.floor(
          50 +
            Math.random() * 45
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

  const toggles = [
    {
      title:
        "AUTO BUY",
      value: autoBuy,
      setter:
        setAutoBuy,
    },

    {
      title:
        "AUTO SELL",
      value: autoSell,
      setter:
        setAutoSell,
    },

    {
      title:
        "TRAILING STOP",
      value:
        trailingStop,
      setter:
        setTrailingStop,
    },

    {
      title:
        "AI DEFENSE",
      value: aiDefense,
      setter:
        setAiDefense,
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
          bottom-[-120px]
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
            AUTO TRADE CONTROL
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            AI EXECUTION SETTINGS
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
          ACTIVE
        </div>
      </div>

      {/* toggles */}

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
        {toggles.map(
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
                "
              >
                <div>
                  <div
                    className="
                      text-xl
                      font-black
                    "
                  >
                    {
                      item.title
                    }
                  </div>

                  <div
                    className="
                      text-zinc-500
                      text-sm
                      mt-1
                    "
                  >
                    AI AUTOMATION
                    MODULE
                  </div>
                </div>

                <button
                  onClick={() =>
                    item.setter(
                      !item.value
                    )
                  }
                  className={`
                    w-[90px]
                    h-[48px]
                    rounded-full
                    relative
                    transition-all
                    duration-300
                    ${
                      item.value
                        ? "bg-green-500"
                        : "bg-zinc-700"
                    }
                  `}
                >
                  <div
                    className={`
                      absolute
                      top-1
                      w-[40px]
                      h-[40px]
                      rounded-full
                      bg-white
                      transition-all
                      duration-300
                      ${
                        item.value
                          ? "left-[46px]"
                          : "left-1"
                      }
                    `}
                  />
                </button>
              </div>
            </div>
          )
        )}
      </div>

      {/* stats */}

      <div
        className="
          relative
          z-10
          grid
          grid-cols-1
          md:grid-cols-2
          gap-5
          mt-6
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
            "
          >
            ACTIVE TRADES
          </div>

          <div
            className="
              mt-3
              text-6xl
              font-black
              text-green-400
            "
          >
            {
              activeTrades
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
            "
          >
            AI WIN RATE
          </div>

          <div
            className="
              mt-3
              text-6xl
              font-black
              text-cyan-400
            "
          >
            {
              winRate
            }
            %
          </div>
        </div>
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
            FULLY AUTOMATED
            EXECUTION ENABLED
          </div>
        </div>

        <button
          className="
            px-8
            py-4
            rounded-2xl
            bg-red-500
            text-white
            font-black
            hover:scale-105
            transition-all
          "
        >
          STOP ALL AI
        </button>
      </div>
    </div>
  );
}