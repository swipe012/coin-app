"use client";

type Props = {
  data: number[];
};

export default function CoinSparkline({
  data,
}: Props) {
  if (
    !data ||
    data.length < 2
  ) {
    return null;
  }

  const width = 160;

  const height = 50;

  const min =
    Math.min(...data);

  const max =
    Math.max(...data);

  const range =
    max - min || 1;

  const points =
    data
      .map(
        (
          value,
          index
        ) => {
          const x =
            (index /
              (data.length -
                1)) *
            width;

          const y =
            height -
            ((value -
              min) /
              range) *
              height;

          return `${x},${y}`;
        }
      )
      .join(" ");

  const isUp =
    data[
      data.length - 1
    ] >= data[0];

  return (
    <svg
      width="100%"
      height="50"
      viewBox={`0 0 ${width} ${height}`}
      className="
        overflow-visible
      "
    >
      {/* glow */}

      <polyline
        fill="none"
        stroke={
          isUp
            ? "#4ade80"
            : "#f87171"
        }
        strokeWidth="6"
        opacity="0.15"
        points={points}
      />

      {/* line */}

      <polyline
        fill="none"
        stroke={
          isUp
            ? "#4ade80"
            : "#f87171"
        }
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
}