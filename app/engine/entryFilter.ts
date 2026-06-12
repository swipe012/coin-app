export type EntryFilterInput = {
  market: string;
  closes: number[];
  volumes: number[];
  score: number;
  rsi: number;
  marketState: string;
};

export type EntryFilterResult = {
  allowed: boolean;
  reason: string;
  checks: {
    shortTrendUp: boolean;
    notOverPumped: boolean;
    volumeAlive: boolean;
    rsiSafe: boolean;
    marketBull: boolean;
  };
};

function percentChange(from: number, to: number) {
  if (!from || from === 0) return 0;
  return ((to - from) / from) * 100;
}

function avg(values: number[]) {
  if (values.length === 0) return 0;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

export function checkEntryFilter(input: EntryFilterInput): EntryFilterResult {
  const { closes, volumes, rsi, marketState } = input;

  if (closes.length < 20 || volumes.length < 20) {
    return {
      allowed: false,
      reason: "2차 필터 데이터 부족",
      checks: {
        shortTrendUp: false,
        notOverPumped: false,
        volumeAlive: false,
        rsiSafe: false,
        marketBull: false,
      },
    };
  }

  const lastPrice = closes[closes.length - 1];
  const price5Ago = closes[closes.length - 6];
  const price15Ago = closes[closes.length - 16];

  const change5 = percentChange(price5Ago, lastPrice);
  const change15 = percentChange(price15Ago, lastPrice);

  const recentVolumes = volumes.slice(-5);
  const previousVolumes = volumes.slice(-20, -5);

  const recentVolumeAvg = avg(recentVolumes);
  const previousVolumeAvg = avg(previousVolumes);

  const shortTrendUp = change5 >= -0.3;
  const notOverPumped = change15 <= 4;
  const volumeAlive = recentVolumeAvg >= previousVolumeAvg * 0.7;
  const rsiSafe = rsi >= 40 && rsi <= 68;
  const marketBull = marketState === "BULL";

  const failedReasons: string[] = [];

  if (!shortTrendUp) {
    failedReasons.push(`단기 추세 약함 5봉 변화율 ${change5.toFixed(2)}%`);
  }

  if (!notOverPumped) {
    failedReasons.push(`최근 과열 가능성 15봉 변화율 ${change15.toFixed(2)}%`);
  }

  if (!volumeAlive) {
    failedReasons.push("최근 거래량 약화");
  }

  if (!rsiSafe) {
    failedReasons.push(`RSI 안전구간 이탈 ${rsi.toFixed(2)}`);
  }

  if (!marketBull) {
    failedReasons.push(`시장상태 BULL 아님: ${marketState}`);
  }

  const allowed = failedReasons.length === 0;

  return {
    allowed,
    reason: allowed
      ? "2차 진입 필터 통과"
      : `2차 진입 필터 차단: ${failedReasons.join(" / ")}`,
    checks: {
      shortTrendUp,
      notOverPumped,
      volumeAlive,
      rsiSafe,
      marketBull,
    },
  };
}