"use client";

import { useEffect, useState } from "react";

export default function RealtimeOrderBook() {
  const [asks, setAsks] =
    useState<any[]>([]);

  const [bids, setBids] =
    useState<any[]>([]);

  useEffect(() => {
    const generate = () => {
      const askData =
        Array.from({
          length: 10,
        }).map(
          (_, index) => ({
            price:
              158000000 +
              index * 120000,

            size:
              (
                Math.random() *
                  12 +
                1
              ).toFixed(2),
          })
        );

      const bidData =
        Array.from({
          length: 10,
        }).map(
          (_, index) => ({
            price:
              157000000 -
              index * 120000,

            size:
              (
                Math.random() *
                  12 +
                1
              ).toFixed(2),
          })
        );

      setAsks(askData);
      setBids(bidData);
    };

    generate();

    const interval =
      setInterval(
        generate,
        1200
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
          top-[-120px]
          w-[260px]
          h-[260px]
          rounded-full
          bg-red-500/10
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
            ORDER BOOK
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            LIVE MARKET DEPTH
          </div>
        </div>

        <div
          className="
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
          BTC/KRW
        </div>
      </div>

      {/* table */}

      <div
        className="
          relative
          z-10
          grid
          grid-cols-2
          gap-4
        "
      >
        {/* asks */}

        <div>
          <div
            className="
              text-red-400
              font-black
              text-lg
              mb-3
            "
          >
            SELL WALL
          </div>

          <div
            className="
              space-y-2
            "
          >
            {asks.map(
              (
                ask,
                index
              ) => (
                <div
                  key={index}
                  className="
                    relative
                    overflow-hidden
                    rounded-2xl
                    border
                    border-red-500/20
                    bg-red-500/5
                    p-3
                  "
                >
                  <div
                    className="
                      absolute
                      right-0
                      top-0
                      bottom-0
                      bg-red-500/10
                    "
                    style={{
                      width: `${
                        Number(
                          ask.size
                        ) * 7
                      }%`,
                    }}
                  />

                  <div
                    className="
                      relative
                      z-10
                      flex
                      items-center
                      justify-between
                    "
                  >
                    <div
                      className="
                        text-red-300
                        font-bold
                      "
                    >
                      ₩
                      {ask.price.toLocaleString()}
                    </div>

                    <div
                      className="
                        text-white
                        font-black
                      "
                    >
                      {ask.size}
                    </div>
                  </div>
                </div>
              )
            )}
          </div>
        </div>

        {/* bids */}

        <div>
          <div
            className="
              text-green-400
              font-black
              text-lg
              mb-3
            "
          >
            BUY WALL
          </div>

          <div
            className="
              space-y-2
            "
          >
            {bids.map(
              (
                bid,
                index
              ) => (
                <div
                  key={index}
                  className="
                    relative
                    overflow-hidden
                    rounded-2xl
                    border
                    border-green-500/20
                    bg-green-500/5
                    p-3
                  "
                >
                  <div
                    className="
                      absolute
                      left-0
                      top-0
                      bottom-0
                      bg-green-500/10
                    "
                    style={{
                      width: `${
                        Number(
                          bid.size
                        ) * 7
                      }%`,
                    }}
                  />

                  <div
                    className="
                      relative
                      z-10
                      flex
                      items-center
                      justify-between
                    "
                  >
                    <div
                      className="
                        text-green-300
                        font-bold
                      "
                    >
                      ₩
                      {bid.price.toLocaleString()}
                    </div>

                    <div
                      className="
                        text-white
                        font-black
                      "
                    >
                      {bid.size}
                    </div>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}