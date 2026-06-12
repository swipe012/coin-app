import {
  buyMarket,
  sellMarket,
  isDryRun,
  getKrwBalance,
  calculateBuyAmount,
} from "./upbitClient";

import { riskManager } from "./riskManager";
import {
  addPosition,
  getStoredPosition,
  removePosition,
} from "./positionStore";
import { saveTradeLog } from "./tradeLogger";
import { strategyConfig } from "./strategyConfig";

export type OrderSignal = {
  code: string;
  signal: string;
  score: number;
  rsi: number;
  marketState: string;
  reason: string;
  explain?: string;
  canEnter?: boolean;
  priorityScore?: number;
  priorityReason?: string;
  trade_price?: number;
};

export type OrderResult = {
  executed: boolean;
  mode: "DRY_RUN" | "REAL_ORDER";
  side: "BUY" | "SELL" | "HOLD";
  market: string;
  amount?: number;
  volume?: string;
  krwBalance?: number;
  reason: string;
  result?: any;
};

export async function executeOrderBySignal(
  signal: OrderSignal
): Promise<OrderResult> {
  const mode = isDryRun() ? "DRY_RUN" : "REAL_ORDER";

  try {
    if (signal.signal === "BUY") {
      if (!strategyConfig.tradingEnabled) {
        return {
          executed: false,
          mode,
          side: "HOLD",
          market: signal.code,
          reason: "TRADING_ENABLED=false 상태라 신규 매수 차단",
        };
      }

      if (!signal.canEnter) {
        return {
          executed: false,
          mode,
          side: "HOLD",
          market: signal.code,
          reason: signal.priorityReason ?? "우선순위 조건 미충족",
        };
      }

      const storedPosition = getStoredPosition(signal.code);

      if (storedPosition) {
        return {
          executed: false,
          mode,
          side: "HOLD",
          market: signal.code,
          reason: "이미 파일 저장 포지션 보유 중",
        };
      }

      const hasOpenPosition = riskManager.getPosition(signal.code) !== null;
      const currentPositions = riskManager.getPositionCount();

      const risk = riskManager.canBuy({
        symbol: signal.code,
        currentPositions,
        hasOpenPosition,
      });

      if (!risk.allowed) {
        return {
          executed: false,
          mode,
          side: "HOLD",
          market: signal.code,
          reason: risk.reason,
        };
      }

      const krwBalance = await getKrwBalance();
      const buyAmount = calculateBuyAmount(krwBalance);

      if (buyAmount <= 0) {
        return {
          executed: false,
          mode,
          side: "HOLD",
          market: signal.code,
          krwBalance,
          reason: "매수 가능 금액 부족",
        };
      }

      const result = await buyMarket({
        market: signal.code,
        amount: buyAmount,
      });

      if (signal.trade_price) {
        const quantity = buyAmount / signal.trade_price;

        riskManager.openPosition(signal.code, signal.trade_price, quantity);

        addPosition({
          symbol: signal.code,
          entryPrice: signal.trade_price,
          highestPrice: signal.trade_price,
          quantity,
          openedAt: Date.now(),
        });
      }

      saveTradeLog({
        type: "BUY",
        market: signal.code,
        price: signal.trade_price,
        amount: buyAmount,
        score: signal.score,
        rsi: signal.rsi,
        marketState: signal.marketState,
        reason: signal.reason,
        explain: signal.explain,
        mode,
      });

      return {
        executed: true,
        mode,
        side: "BUY",
        market: signal.code,
        amount: buyAmount,
        krwBalance,
        reason: "BUY 주문 실행",
        result,
      };
    }

    if (signal.signal === "SELL") {
      const storedPosition = getStoredPosition(signal.code);
      const memoryPosition = riskManager.getPosition(signal.code);

      const position = memoryPosition ?? storedPosition;

      if (!position) {
        return {
          executed: false,
          mode,
          side: "HOLD",
          market: signal.code,
          reason: "매도할 포지션 없음",
        };
      }

      const volume = String(position.quantity);

      const result = await sellMarket({
        market: signal.code,
        volume,
      });

      if (signal.trade_price) {
        riskManager.closePosition(signal.code, signal.trade_price);
      }

      removePosition(signal.code);

      saveTradeLog({
        type: "SELL",
        market: signal.code,
        price: signal.trade_price,
        volume,
        score: signal.score,
        rsi: signal.rsi,
        marketState: signal.marketState,
        reason: signal.reason,
        explain: signal.explain,
        mode,
      });

      return {
        executed: true,
        mode,
        side: "SELL",
        market: signal.code,
        volume,
        reason: "SELL 주문 실행",
        result,
      };
    }

    return {
      executed: false,
      mode,
      side: "HOLD",
      market: signal.code,
      reason: signal.reason ?? "HOLD",
    };
  } catch (error: any) {
    console.error("[OrderEngine 오류]", error);

    return {
      executed: false,
      mode,
      side: "HOLD",
      market: signal.code,
      reason: error.message ?? "주문 엔진 오류",
    };
  }
}