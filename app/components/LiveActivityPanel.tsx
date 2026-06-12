"use client";

type Props = {
  coins: any[];
};

export default function LiveActivityPanel({
  coins,
}: Props) {
  const logs =
    coins.flatMap(
      (coin) => {
        const actions = [
          "LONG ENTRY",
          "SHORT ENTRY",
          "TP EXECUTED",
          "AI SCAN",
          "VOLUME SPIKE",
          "TREND SHIFT",
        ];

        return Array.from({
          length: 2,
        }).map(() => ({
          market:
            coin.market.replace(
              "KRW-",
              ""
            ),

          action:
            actions[
              Math.floor(
                Math.random() *
                  actions.length
              )
            ],

          score:
            coin.score,

          time:
            new Date().toLocaleTimeString(),
        }));
      }
    );

  return (
    <div
      className="
        relative
        overflow-hidden
        rounded-[38px]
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
          bg-green-500/10
          blur-3xl
        "
      />

      {/* top */}

      <div
        className="
          relative
          z-10
          flex
          items-center
          justify-between
          mb-6
        "
      >
        <div>
          <div
            className="
              text-4xl
              font-black
            "
          >
            LIVE ACTIVITY
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            AI ENGINE EVENT STREAM
          </div>
        </div>

        <div
          className="
            flex
            items-center
            gap-2
            px-5
            py-3
            rounded-2xl
            bg-zinc-800
            border
            border-zinc-700
            text-sm
            font-black
          "
        >
          <div
            className="
              w-2
              h-2
              rounded-full
              bg-green-400
              animate-pulse
            "
          />

          LIVE
        </div>
      </div>

      {/* stream */}

      <div
        className="
          relative
          z-10
          space-y-4
          max-h-[500px]
          overflow-hidden
        "
      >
        {[...logs, ...logs]
          .slice(0, 14)
          .map(
            (
              log,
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
                  flex
                  items-center
                  justify-between
                  transition-all
                  duration-300
                  hover:bg-black/50
                "
              >
                {/* left */}

                <div
                  className="
                    flex
                    items-center
                    gap-4
                  "
                >
                  <div
                    className="
                      w-3
                      h-3
                      rounded-full
                      bg-green-400
                      animate-pulse
                    "
                  />

                  <div>
                    <div
                      className="
                        text-xl
                        font-black
                      "
                    >
                      {
                        log.market
                      }
                    </div>

                    <div
                      className="
                        text-zinc-500
                        text-sm
                        mt-1
                      "
                    >
                      {
                        log.time
                      }
                    </div>
                  </div>
                </div>

                {/* center */}

                <div
                  className="
                    text-center
                  "
                >
                  <div
                    className="
                      text-lg
                      font-black
                      text-green-400
                    "
                  >
                    {
                      log.action
                    }
                  </div>

                  <div
                    className="
                      text-zinc-500
                      text-xs
                      mt-1
                    "
                  >
                    AI EVENT
                  </div>
                </div>

                {/* right */}

                <div
                  className="
                    text-right
                  "
                >
                  <div
                    className="
                      text-2xl
                      font-black
                    "
                  >
                    {
                      log.score
                    }
                  </div>

                  <div
                    className="
                      text-zinc-500
                      text-xs
                      mt-1
                    "
                  >
                    SCORE
                  </div>
                </div>
              </div>
            )
          )}
      </div>
    </div>
  );
}