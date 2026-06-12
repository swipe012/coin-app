"use client";

import {
  useEffect,
  useState,
} from "react";

export default function AIEmergencyControl() {
  const [
    emergencyMode,
    setEmergencyMode,
  ] = useState(false);

  const [
    liquidationRisk,
    setLiquidationRisk,
  ] = useState(12);

  const [
    volatility,
    setVolatility,
  ] = useState(34);

  const [
    aiConfidence,
    setAiConfidence,
  ] = useState(91);

  useEffect(() => {
    const update = () => {
      setLiquidationRisk(
        Math.floor(
          Math.random() * 60
        )
      );

      setVolatility(
        Math.floor(
          15 +
            Math.random() * 80
        )
      );

      setAiConfidence(
        Math.floor(
          50 +
            Math.random() * 50
        )
      );
    };

    update();

    const interval =
      setInterval(
        update,
        2000
      );

    return () =>
      clearInterval(
        interval
      );
  }, []);

  const riskColor =
    liquidationRisk >= 40
      ? "text-red-400"
      : liquidationRisk >= 25
        ? "text-yellow-400"
        : "text-green-400";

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
          left-[-120px]
          w-[240px]
          h-[240px]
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
            EMERGENCY CONTROL
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            AI DEFENSE SYSTEM
          </div>
        </div>

        <button
          onClick={() =>
            setEmergencyMode(
              !emergencyMode
            )
          }
          className={`
            px-5
            py-3
            rounded-2xl
            font-black
            transition-all
            duration-300
            ${
              emergencyMode
                ? "bg-red-500 text-white"
                : "bg-green-500 text-black"
            }
          `}
        >
          {emergencyMode
            ? "EMERGENCY"
            : "SAFE"}
        </button>
      </div>

      {/* grid */}

      <div
        className="
          relative
          z-10
          grid
          grid-cols-1
          md:grid-cols-3
          gap-5
        "
      >
        {/* risk */}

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
              font-bold
            "
          >
            LIQUIDATION RISK
          </div>

          <div
            className={`
              mt-3
              text-5xl
              font-black
              ${riskColor}
            `}
          >
            {
              liquidationRisk
            }
            %
          </div>

          <div
            className="
              mt-4
              h-3
              rounded-full
              bg-zinc-800
              overflow-hidden
            "
          >
            <div
              className={`
                h-full
                ${
                  liquidationRisk >=
                  40
                    ? "bg-red-500"
                    : liquidationRisk >=
                        25
                      ? "bg-yellow-400"
                      : "bg-green-500"
                }
              `}
              style={{
                width: `${liquidationRisk}%`,
              }}
            />
          </div>
        </div>

        {/* volatility */}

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
              font-bold
            "
          >
            MARKET VOLATILITY
          </div>

          <div
            className="
              mt-3
              text-5xl
              font-black
              text-orange-400
            "
          >
            {
              volatility
            }
            %
          </div>

          <div
            className="
              mt-4
              h-3
              rounded-full
              bg-zinc-800
              overflow-hidden
            "
          >
            <div
              className="
                h-full
                bg-orange-500
              "
              style={{
                width: `${volatility}%`,
              }}
            />
          </div>
        </div>

        {/* confidence */}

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
              font-bold
            "
          >
            AI CONFIDENCE
          </div>

          <div
            className="
              mt-3
              text-5xl
              font-black
              text-cyan-400
            "
          >
            {
              aiConfidence
            }
            %
          </div>

          <div
            className="
              mt-4
              h-3
              rounded-full
              bg-zinc-800
              overflow-hidden
            "
          >
            <div
              className="
                h-full
                bg-cyan-500
              "
              style={{
                width: `${aiConfidence}%`,
              }}
            />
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
              AUTO DEFENSE STATUS
            </div>

            <div
              className="
                text-2xl
                font-black
                mt-2
              "
            >
              {emergencyMode
                ? "POSITION REDUCTION ENABLED"
                : "NORMAL OPERATION"}
            </div>
          </div>

          <button
            className="
              px-6
              py-4
              rounded-2xl
              bg-red-500
              text-white
              font-black
              hover:scale-105
              transition-all
            "
          >
            FORCE ALL CLOSE
          </button>
        </div>
      </div>
    </div>
  );
}