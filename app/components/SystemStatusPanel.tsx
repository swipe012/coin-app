"use client";

type Props = {
  running: boolean;
};

export default function SystemStatusPanel({
  running,
}: Props) {
  const cpu =
    Math.floor(
      30 + Math.random() * 50
    );

  const memory =
    Math.floor(
      40 + Math.random() * 40
    );

  const ping =
    Math.floor(
      10 + Math.random() * 40
    );

  const aiConfidence =
    Math.floor(
      70 + Math.random() * 25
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
          top-[-120px]
          left-[-120px]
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
            SYSTEM STATUS
          </div>

          <div
            className="
              text-zinc-500
              mt-2
            "
          >
            AI ENGINE MONITOR
          </div>
        </div>

        <div
          className={`
            px-5
            py-3
            rounded-2xl
            text-sm
            font-black
            ${
              running
                ? "bg-green-500 text-black"
                : "bg-red-500 text-white"
            }
          `}
        >
          {running
            ? "ONLINE"
            : "OFFLINE"}
        </div>
      </div>

      {/* metrics */}

      <div
        className="
          relative
          z-10
          space-y-5
        "
      >
        {/* cpu */}

        <Metric
          title="CPU LOAD"
          value={`${cpu}%`}
          percent={cpu}
          color="bg-cyan-400"
        />

        {/* ram */}

        <Metric
          title="MEMORY"
          value={`${memory}%`}
          percent={memory}
          color="bg-purple-400"
        />

        {/* ping */}

        <Metric
          title="NETWORK"
          value={`${ping}ms`}
          percent={100 - ping}
          color="bg-green-400"
        />

        {/* ai */}

        <Metric
          title="AI CONFIDENCE"
          value={`${aiConfidence}%`}
          percent={aiConfidence}
          color="bg-orange-400"
        />
      </div>

      {/* footer */}

      <div
        className="
          relative
          z-10
          mt-8
          rounded-3xl
          border
          border-zinc-800
          bg-black/30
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
                text-zinc-500
                text-sm
              "
            >
              ENGINE
            </div>

            <div
              className="
                text-2xl
                font-black
                mt-1
              "
            >
              GPT-TRADER-X
            </div>
          </div>

          <div
            className="
              flex
              items-center
              gap-2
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

            <div
              className="
                font-black
              "
            >
              STABLE
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Metric({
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
    <div>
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
            text-sm
            font-bold
          "
        >
          {title}
        </div>

        <div
          className="
            text-lg
            font-black
          "
        >
          {value}
        </div>
      </div>

      <div
        className="
          h-3
          rounded-full
          bg-black/40
          overflow-hidden
        "
      >
        <div
          className={`
            h-full
            rounded-full
            transition-all
            duration-500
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