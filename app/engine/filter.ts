import { detectVolumeExplosion } from "./volume";

import { detectPowerTrend } from "./power";

import { detectDangerVolatility } from "./volatility";

import { detectFearDump } from "./fear";

import { detectFakeBreakout } from "./fakeBreakout";

export function validateEntry(
  coin: any
) {
  // =====================
  // 거래량 부족 차단
  // =====================

  if (
    coin.volumeRatio < 1.3
  ) {
    return false;
  }

  // =====================
  // RSI 과열 차단
  // =====================

  if (coin.rsi >= 75) {
    return false;
  }

  // =====================
  // MACD 음수 차단
  // =====================

  if (
    coin.histogram <= 0
  ) {
    return false;
  }

  // =====================
  // 체결강도 약함 차단
  // =====================

  if (
    (coin.power || 0) <
    60
  ) {
    return false;
  }

  // =====================
  // 급등 차단
  // =====================

  const realtime =
    (coin.change || 0) *
    100;

  if (realtime >= 8) {
    return false;
  }

  // =====================
  // 거래량 폭발
  // =====================

  const volumePass =
    detectVolumeExplosion(
      coin.currentVolume || 0,
      coin.averageVolume || 1
    );

  if (!volumePass) {
    return false;
  }

  // =====================
  // 체결강도 상승
  // =====================

  const powerPass =
    detectPowerTrend(
      coin.powerHistory || []
    );

  if (!powerPass) {
    return false;
  }

  // =====================
  // 위험 변동성 차단
  // =====================

  const danger =
    detectDangerVolatility(
      coin.candleHistory || []
    );

  if (danger) {
    return false;
  }

  // =====================
  // 공포 급락 차단
  // =====================

  const fear =
    detectFearDump(
      coin.candleHistory || []
    );

  if (fear) {
    return false;
  }

  // =====================
  // 가짜 돌파 차단
  // =====================

const fake =
  detectFakeBreakout(
    coin.candleHistory || []
  );

  if (fake) {
    return false;
  }

  return true;
}