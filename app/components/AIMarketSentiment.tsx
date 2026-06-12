"use client";

import {
  useEffect,
  useState,
} from "react";

export default function AIMarketSentiment() {
  const [fearGreed, setFearGreed] =
    useState(72);

  const [btcDominance, setBtcDominance] =
    useState(54.2);

  const [altStrength, setAltStrength] =
    useState(68);

  const [fundingRate, setFundingRate] =
    useState(0.018);

  useEffect(() => {
    const update = () => {
      setFearGreed(
        Math.floor(
          40 +
            Math.random() * 55
        )
      );

      setBtcDominance(
        Number(
          (
            45 +
            Math.random() * 12
          ).toFixed(1)
        )
      );

      setAltStrength(
        Math.floor(
          30 +
            Math.random() * 70
        )
      );

      setFundingRate(
        Number(
          (
            Math.random() *
              0.08 -
            0.03
          ).toFixed(3)
        )
      );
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
        "FEAR & GREED",
      value:
        fearGreed,
      suffix: "",
      color:
        "from-green-400 to-emerald-500",
    },

    {
      title:
        "BTC DOMINANCE",
      value:
        btcDominance,
      suffix: "%",
      color:
        "from-orange-400 to-yellow-500",
    },

    {
      title:
        "ALT STRENGTH",
      value:
        altStrength,
      suffix: "%",
      color:
        "from-cyan-400 to-blue-500",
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
            MARKET SENTIMENT
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            AI MACRO ANALYSIS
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
          LIVE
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
                  {
                    item.suffix
                  }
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
                    ${item.color}
                  `}
                  style={{
                    width: `${Math.min(
                      Number(
                        item.value
                      ),
                      100
                    )}%`,
                  }}
                />
              </div>
            </div>
          )
        )}
      </div>

      {/* funding */}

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
          FUTURES FUNDING RATE
        </div>

        <div
          className={`
            mt-3
            text-5xl
            font-black
            ${
              fundingRate >= 0
                ? "text-green-400"
                : "text-red-400"
            }
          `}
        >
          {fundingRate >= 0
            ? "+"
            : ""}
          {fundingRate}
        </div>
      </div>
    </div>
  );
}