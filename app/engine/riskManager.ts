// src/lib/riskManager.ts

export type TradeResult = "WIN" | "LOSS";

export type RiskCheckInput = {
  symbol: string;
  currentPositions: number;
  hasOpenPosition: boolean;
};

export type RiskCheckResult = {
  allowed: boolean;
  reason: string;
};

type PositionState = {
  symbol: string;
  entryPrice: number;
  highestPrice: number;
  quantity: number;
  openedAt: number;
};

class RiskManager {
  private dailyLoss = 0;
  private consecutiveLosses = 0;
  private positions = new Map<string, PositionState>();
  private lastResetDate = new Date().toDateString();

  // ===== 실전 기본값 =====
  private readonly MAX_DAILY_LOSS_PERCENT = -5; // 하루 -5% 손실 제한
  private readonly MAX_CONSECUTIVE_LOSSES = 3; // 3연패 시 진입 중단
  private readonly MAX_POSITIONS = 3; // 최대 보유 코인 수
  private readonly STOP_LOSS_PERCENT = -2.5; // 기본 손절
  private readonly TRAILING_STOP_PERCENT = -2; // 고점 대비 -2%
  private readonly TAKE_PROFIT_LEVELS = [3, 5, 7]; // 익절 구간

  private resetIfNewDay() {
    const today = new Date().toDateString();

    if (today !== this.lastResetDate) {
      this.dailyLoss = 0;
      this.consecutiveLosses = 0;
      this.lastResetDate = today;

      console.log("[RiskManager] New day reset complete");
    }
  }

  canBuy(input: RiskCheckInput): RiskCheckResult {
    this.resetIfNewDay();

    if (this.dailyLoss <= this.MAX_DAILY_LOSS_PERCENT) {
      return {
        allowed: false,
        reason: `일일 손실 제한 도달 (${this.dailyLoss.toFixed(2)}%)`,
      };
    }

    if (this.consecutiveLosses >= this.MAX_CONSECUTIVE_LOSSES) {
      return {
        allowed: false,
        reason: `연속 손실 제한 도달 (${this.consecutiveLosses}회)`,
      };
    }

    if (input.currentPositions >= this.MAX_POSITIONS) {
      return {
        allowed: false,
        reason: `최대 포지션 수 초과 (${input.currentPositions}/${this.MAX_POSITIONS})`,
      };
    }

    if (input.hasOpenPosition || this.positions.has(input.symbol)) {
      return {
        allowed: false,
        reason: `${input.symbol} 이미 보유 중`,
      };
    }

    return {
      allowed: true,
      reason: "리스크 조건 통과",
    };
  }

  openPosition(symbol: string, entryPrice: number, quantity: number) {
    this.positions.set(symbol, {
      symbol,
      entryPrice,
      highestPrice: entryPrice,
      quantity,
      openedAt: Date.now(),
    });

    console.log(`[RiskManager] Position opened: ${symbol} @ ${entryPrice}`);
  }

  closePosition(symbol: string, exitPrice: number): number {
    const position = this.positions.get(symbol);

    if (!position) {
      return 0;
    }

    const pnlPercent =
      ((exitPrice - position.entryPrice) / position.entryPrice) * 100;

    this.positions.delete(symbol);
    this.recordTradeResult(pnlPercent);

    console.log(
      `[RiskManager] Position closed: ${symbol}, PnL: ${pnlPercent.toFixed(2)}%`
    );

    return pnlPercent;
  }

  shouldSell(symbol: string, currentPrice: number): RiskCheckResult {
    const position = this.positions.get(symbol);

    if (!position) {
      return {
        allowed: false,
        reason: "보유 포지션 없음",
      };
    }

    if (currentPrice > position.highestPrice) {
      position.highestPrice = currentPrice;
      this.positions.set(symbol, position);
    }

    const pnlPercent =
      ((currentPrice - position.entryPrice) / position.entryPrice) * 100;

    const drawdownFromHigh =
      ((currentPrice - position.highestPrice) / position.highestPrice) * 100;

    if (pnlPercent <= this.STOP_LOSS_PERCENT) {
      return {
        allowed: true,
        reason: `자동 손절 발동 (${pnlPercent.toFixed(2)}%)`,
      };
    }

    if (pnlPercent >= 3 && drawdownFromHigh <= this.TRAILING_STOP_PERCENT) {
      return {
        allowed: true,
        reason: `트레일링 스탑 발동 / 수익 ${pnlPercent.toFixed(
          2
        )}% / 고점대비 ${drawdownFromHigh.toFixed(2)}%`,
      };
    }

    for (const level of this.TAKE_PROFIT_LEVELS) {
      if (pnlPercent >= level) {
        return {
          allowed: true,
          reason: `자동 익절 조건 도달 (+${level}%) / 현재 ${pnlPercent.toFixed(
            2
          )}%`,
        };
      }
    }

    return {
      allowed: false,
      reason: `보유 유지 / 현재 수익률 ${pnlPercent.toFixed(2)}%`,
    };
  }

  private recordTradeResult(pnlPercent: number) {
    if (pnlPercent < 0) {
      this.dailyLoss += pnlPercent;
      this.consecutiveLosses += 1;
    } else {
      this.consecutiveLosses = 0;
    }
  }

  getPosition(symbol: string) {
    return this.positions.get(symbol) || null;
  }

  getAllPositions() {
    return Array.from(this.positions.values());
  }

  getPositionCount() {
    return this.positions.size;
  }

  getRiskStatus() {
    this.resetIfNewDay();

    return {
      dailyLoss: this.dailyLoss,
      consecutiveLosses: this.consecutiveLosses,
      maxDailyLoss: this.MAX_DAILY_LOSS_PERCENT,
      maxConsecutiveLosses: this.MAX_CONSECUTIVE_LOSSES,
      maxPositions: this.MAX_POSITIONS,
      currentPositions: this.positions.size,
      positions: this.getAllPositions(),
    };
  }
}

export const riskManager = new RiskManager();