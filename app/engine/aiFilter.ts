export function aiFinalFilter(
  coin: any
) {
  const score =
    coin.score || 0;

  const power =
    coin.power || 0;

  const volume =
    coin.volumeRatio || 0;

  const rsi =
    coin.rsi || 0;

  const hist =
    coin.histogram || 0;

  // =====================
  // 최종 AI 필터
  // =====================

  // 점수 부족

  if (score < 120) {
    return false;
  }

  // 거래량 부족

  if (volume < 1.5) {
    return false;
  }

  // 체결강도 부족

  if (power < 65) {
    return false;
  }

  // RSI 과열

  if (rsi >= 75) {
    return false;
  }

  // MACD 음수

  if (hist <= 0) {
    return false;
  }

  return true;
}