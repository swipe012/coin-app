"use client";

import {
  useEffect,
  useState,
} from "react";

type VaultData = {
  safeCapital: number;

  futuresCapital: number;

  protectedProfit: number;

  recoveredProfit: number;

  dangerLevel: number;

  mode:
    | "SAFE LOCK"
    | "ATTACK MODE"
    | "EMERGENCY";
};

export default function AIProfitVault() {
  const [data, setData] =
    useState<VaultData>({
      safeCapital: 0,

      futuresCapital: 0,

      protectedProfit: 0,

      recoveredProfit: 0,

      dangerLevel: 0,

      mode: "SAFE LOCK",
    });

  useEffect(() => {
    const generate =
      () => {
        const safeCapital =
          Math.floor(
            4000 +
              Math.random() *
                4000
          );

        const futuresCapital =
          Math.floor(
            300 +
              Math.random() *
                1500
          );

        const protectedProfit =
          Math.floor(
            200 +
              Math.random() *
                3000
          );

        const recoveredProfit =
          Math.floor(
            100 +
              Math.random() *
                1000
          );

        const dangerLevel =
          Math.floor(
            Math.random() *
              100
          );

        let mode:
          | "SAFE LOCK"
          | "ATTACK MODE"
          | "EMERGENCY" =
          "SAFE LOCK";

        if (
          dangerLevel >=
          75
        ) {
          mode =
            "EMERGENCY";
        } else if (
          futuresCapital >=
          1200
        ) {
          mode =
            "ATTACK MODE";
        }

        setData({
          safeCapital,

          futuresCapital,

          protectedProfit,

          recoveredProfit,

          dangerLevel,

          mode,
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
          top-[-120px]
          left-[-120px]
          w-[350px]
          h-[350px]
          rounded-full
          bg-green-500/10
          blur-3xl
        "
      />

      <div className="relative z-10">
        <div
          className="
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
              PROFIT VAULT
            </div>

            <div
              className="
                text-zinc-500
                mt-2
              "
            >
              SAFE PROFIT PROTECTION SYSTEM
            </div>
          </div>

          <div
            className={`
              px-5
              py-3
              rounded-2xl
              font-black
              ${
                data.mode ===
                "SAFE LOCK"
                  ? "bg-green-500 text-black"
                  : data.mode ===
                      "ATTACK MODE"
                    ? "bg-red-500 text-white"
                    : "bg-yellow-500 text-black"
              }
            `}
          >
            {data.mode}
          </div>
        </div>

        <div
          className="
            grid
            grid-cols-1
            xl:grid-cols-2
            gap-5
          "
        >
          <VaultCard
            title="SAFE CAPITAL"
            value={`${data.safeCapital.toLocaleString()} USDT`}
            percent={85}
            color="bg-green-400"
          />

          <VaultCard
            title="FUTURES CAPITAL"
            value={`${data.futuresCapital.toLocaleString()} USDT`}
            percent={45}
            color="bg-red-400"
          />

          <VaultCard
            title="PROTECTED PROFIT"
            value={`${data.protectedProfit.toLocaleString()} USDT`}
            percent={92}
            color="bg-cyan-400"
          />

          <VaultCard
            title="RECOVERED PROFIT"
            value={`${data.recoveredProfit.toLocaleString()} USDT`}
            percent={65}
            color="bg-purple-400"
          />
        </div>

        <div className="mt-8">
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
              SYSTEM RISK
            </div>

            <div className="font-black">
              {
                data.dangerLevel
              }
              %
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
                ${
                  data.dangerLevel >=
                  75
                    ? "bg-red-500"
                    : data.dangerLevel >=
                        45
                      ? "bg-yellow-400"
                      : "bg-green-400"
                }
              `}
              style={{
                width: `${data.dangerLevel}%`,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function VaultCard({
  title,
  value,
  percent,
  color,
}: {
  title: string;
  value: string;
  percent: number;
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
          text-sm
          text-zinc-500
          font-bold
        "
      >
        {title}
      </div>

      <div
        className="
          mt-3
          text-3xl
          font-black
        "
      >
        {value}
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
            ${color}
          `}
          style={{
            width: `${percent}%`,
          }}
        />
      </div>
    </div>
  );
}