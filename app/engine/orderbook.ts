export function detectOrderbookWall(
  bidSize: number,
  askSize: number
) {
  // =====================
  // 매수벽 우세
  // =====================

  if (
    bidSize >
    askSize * 1.5
  ) {
    return "BULL";
  }

  // =====================
  // 매도벽 우세
  // =====================

  if (
    askSize >
    bidSize * 1.5
  ) {
    return "BEAR";
  }

  return "NORMAL";
}