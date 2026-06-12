import { detectTrend } from "./trend";

import { detectWhaleEntry } from "./whale";

import { detectBullPattern } from "./pattern";

import { detectReversalSignal } from "./reversal";

import { detectSmartMoney } from "./smartMoney";

import { detectOrderbookWall } from "./orderbook";

import { detectInstitutionFlow } from "./institution";

import { detectVolumeCluster } from "./volumeCluster";

import { detectTopGainer } from "./topGainer";

import { detectFakeBreakout } from "./fakeBreakout";

import { normalizeScore } from "./scoreNormalizer";

import { detectTrendStrength } from "./trendStrength";

import { detectVolatility } from "./volatilityFilter";

import { getBestScoreRange } from "./aiLearning";

export function calculateAIScore(
  coin: any,
  allCoins: any[] = []
) {
  let score = 0;

  // =====================
  // EMA 추세 강도
  // =====================

  const trendPower =
    detectTrendStrength(
      coin
    );

  if (
    trendPower ===
    "STRONG_UP"
  ) {
    score += 45;
  }

  if (
    trendPower === "UP"
  ) {
    score += 15;
  }

  // =====================
  // 변동성 분석
  // =====================

  const volatility =
    detectVolatility(
      coin
    );

  if (
    volatility ===
    "NORMAL"
  ) {
    score += 20;
  }

  if (
    volatility ===
    "HIGH"
  ) {
    score += 5;
  }

  if (
    volatility ===
    "DANGER"
  ) {
    score -= 60;
  }

  // =====================
  // 기본 추세
  // =====================

  const trend =
    detectTrend(
      coin.candleHistory || []
    );

  if (
    trend ===
    "SUPER_UP"
  ) {
    score += 35;
  }

  if (
    trend === "SIDE"
  ) {
    score += 5;
  }

  // =====================
  // 거래량
  // =====================

  if (
    coin.volumeRatio >=
    1.3
  ) {
    score += 10;
  }

  if (
    coin.volumeRatio >=
    1.5
  ) {
    score += 20;
  }

  if (
    coin.volumeRatio >=
    2
  ) {
    score += 30;
  }

  // =====================
  // 거래량 군집
  // =====================

  const cluster =
    detectVolumeCluster(
      coin.volumeHistory || []
    );

  if (cluster) {
    score += 35;
  }

  // =====================
  // MACD
  // =====================

  if (
    coin.histogram > 0
  ) {
    score += 20;
  }

  // =====================
  // RSI
  // =====================

  if (
    coin.rsi >= 45 &&
    coin.rsi <= 68
  ) {
    score += 15;
  }

  // =====================
  // 체결강도
  // =====================

  if (
    (coin.power || 0) >=
    60
  ) {
    score += 20;
  }

  if (
    (coin.power || 0) >=
    75
  ) {
    score += 20;
  }

  // =====================
  // 세력 진입
  // =====================

  const whale =
    detectWhaleEntry(
      coin.powerHistory || [],
      coin.volumeRatio || 0
    );

  if (whale) {
    score += 40;
  }

  // =====================
  // 상승 패턴
  // =====================

  const pattern =
    detectBullPattern(
      coin.candleHistory || []
    );

  if (pattern) {
    score += 25;
  }

  // =====================
  // 반등 시그널
  // =====================

  const reversal =
    detectReversalSignal(
      coin.candleHistory || [],
      coin.rsi || 0
    );

  if (reversal) {
    score += 30;
  }

  // =====================
  // 스마트머니
  // =====================

  const smart =
    detectSmartMoney(
      coin
    );

  if (smart) {
    score += 45;
  }

  // =====================
  // 기관 매집
  // =====================

  const institution =
    detectInstitutionFlow(
      coin
    );

  if (institution) {
    score += 50;
  }

  // =====================
  // 급등 상위
  // =====================

  const top =
    detectTopGainer(
      coin,
      allCoins
    );

  if (top) {
    score += 40;
  }

  // =====================
  // 호가창
  // =====================

  const wall =
    detectOrderbookWall(
      coin.bidSize || 0,
      coin.askSize || 0
    );

  if (wall === "BULL") {
    score += 35;
  }

  if (wall === "BEAR") {
    score -= 40;
  }

  // =====================
  // 페이크 돌파
  // =====================

  const fake =
    detectFakeBreakout(
      coin
    );

  if (fake) {
    score -= 80;
  }

  // =====================
  // 실시간 상승률
  // =====================

  const realtime =
    (coin.change || 0) *
    100;

  if (
    realtime >= 0.3 &&
    realtime <= 4
  ) {
    score += 15;
  }

  // =====================
  // 위험 감점
  // =====================

  if (coin.rsi > 75) {
    score -= 30;
  }

  if (
    coin.histogram < 0
  ) {
    score -= 30;
  }

  // =====================
  // 점수 정규화
  // =====================

  score =
    normalizeScore(
      score
    );

  return score;
}

// =====================
// 매수 조건
// =====================

export function shouldBuy(
  coin: any,
  allCoins: any[] = []
) {
  const score =
    calculateAIScore(
      coin,
      allCoins
    );

  // =====================
  // AI 학습 점수 범위
  // =====================

  const best =
    getBestScoreRange();

  return (
    score >= best.min &&
    score <= best.max &&
    coin.volumeRatio >=
      1.3 &&
    coin.histogram > 0 &&
    (coin.power || 0) >=
      60
  );
}