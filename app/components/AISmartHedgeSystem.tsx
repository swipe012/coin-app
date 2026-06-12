"use client";

import {
  useEffect,
  useState,
} from "react";

type Hedge = {
  asset: string;

  hedgeRatio: number;

  exposure: number;

  protection: number;

  mode:
    | "ACTIVE"
    | "DEFENSE"
    | "NEUTRAL";
};

export default function AISmartHedgeSystem() {
  const [data, setData] =
    useState<Hedge[]>([]);

  useEffect(() => {
    const assets = [
      "BTC",
      "ETH",
      "SOL",
      "XRP",
      "DOGE",
      "SEI",
      "PEPE",
      "ONDO",
    ];

    const modes: (
      | "ACTIVE"
      | "DEFENSE"
      | "NEUTRAL"
    )[] = [
      "ACTIVE",
      "DEFENSE",
      "NEUTRAL",
    ];

    const generate =
      () => {
        const next: Hedge[] =
          Array.from({
            length: 8,
          }).map(() => ({
            asset:
              assets[
                Math.floor(
                  Math.random() *
                    assets.length
                )
              ],

            hedgeRatio:
              Number(
                (
                  Math.random() *
                  100
                ).toFixed(1)
              ),

            exposure:
              Number(
                (
                  Math.random() *
                    100 +
                  20
                ).toFixed(1)
              ),

            protection:
              Number(
                (
                  Math.random() *
                    100
                ).toFixed(1)
              ),

            mode:
              modes[
                Math.floor(
                  Math.random() *
                    modes.length
                )
              ],
          }));

        setData(next);
      };

    generate();

    const interval =
      setInterval(
        generate,
        2200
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
      {/* glow */}

      <div
        className="
          absolute
          top-[-120px]
          left-[-120px]
          w-[320px]
          h-[320px]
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
            SMART HEDGE AI
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            DYNAMIC RISK
            HEDGE ENGINE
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
          HEDGE ACTIVE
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
        {data.map(
          (
            item,
            index
          ) => {
            const modeColor =
              item.mode ===
              "ACTIVE"
                ? "bg-green-500 text-black"
                : item.mode ===
                    "DEFENSE"
                  ? "bg-red-500 text-white"
                  : "bg-yellow-500 text-black";

            return (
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
                  <div
                    className="
                      text-3xl
                      font-black
                    "
                  >
                    {
                      item.asset
                    }
                  </div>

                  <div
                    className={`
                      px-3
                      py-1
                      rounded-xl
                      text-xs
                      font-black
                      ${modeColor}
                    `}
                  >
                    {
                      item.mode
                    }
                  </div>
                </div>

                <div className="mt-5">
                  <div
                    className="
                      text-zinc-500
                      text-sm
                    "
                  >
                    HEDGE RATIO
                  </div>

                  <div
                    className="
                      text-3xl
                      font-black
                      mt-2
                      text-cyan-400
                    "
                  >
                    {
                      item.hedgeRatio
                    }
                    %
                  </div>
                </div>

                <div className="mt-5">
                  <div
                    className="
                      flex
                      items-center
                      justify-between
                    "
                  >
                    <div
                      className="
                        text-zinc-400
                        font-bold
                      "
                    >
                      EXPOSURE
                    </div>

                    <div
                      className="
                        font-black
                      "
                    >
                      {
                        item.exposure
                      }
                      %
                    </div>
                  </div>
                </div>

                {/* protection */}

                <div className="mt-5">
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
                        text-zinc-400
                        font-bold
                      "
                    >
                      PROTECTION
                    </div>

                    <div
                      className="
                        font-black
                      "
                    >
                      {
                        item.protection
                      }
                      %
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
                      className="
                        h-full
                        bg-cyan-500
                      "
                      style={{
                        width: `${item.protection}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          }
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
            HEDGE STATUS
          </div>

          <div
            className="
              text-2xl
              font-black
              mt-2
            "
          >
            AI DEFENSE SYSTEM ONLINE
          </div>
        </div>

        <button
          className="
            px-8
            py-4
            rounded-2xl
            bg-cyan-500
            text-black
            font-black
            hover:scale-105
            transition-all
          "
        >
          OPEN HEDGE MATRIX
        </button>
      </div>
    </div>
  );
}