import {
  loadPositions,
  savePositions,
  StoredPosition,
} from "./positionStore";
import { strategyConfig } from "./strategyConfig";

export type SellDecision = {
  symbol: string;
  action: "HOLD" | "SELL";
  entryPrice: number;
  currentPrice: number;
  highestPrice: number;
  quantity: number;
  profitRate: number;
  drawdownFromHigh: number;
  reason: string;
};

export function updatePositionHighPrice(
  position: StoredPosition,
  currentPrice: number
): StoredPosition {
  return {
    ...position,
    highestPrice: Math.max(position.highestPrice, currentPrice),
  };
}

export function evaluateSell(
  position: StoredPosition,
  currentPrice: number
): SellDecision {
  const updatedPosition = updatePositionHighPrice(position, currentPrice);

  const profitRate =
    ((currentPrice - updatedPosition.entryPrice) /
      updatedPosition.entryPrice) *
    100;

  const drawdownFromHigh =
    ((currentPrice - updatedPosition.highestPrice) /
      updatedPosition.highestPrice) *
    100;

  if (profitRate <= strategyConfig.stopLossPercent) {
    return {
      symbol: updatedPosition.symbol,
      action: "SELL",
      entryPrice: updatedPosition.entryPrice,
      currentPrice,
      highestPrice: updatedPosition.highestPrice,
      quantity: updatedPosition.quantity,
      profitRate: Number(profitRate.toFixed(2)),
      drawdownFromHigh: Number(drawdownFromHigh.toFixed(2)),
      reason: `자동 손절 발동 (${profitRate.toFixed(2)}%)`,
    };
  }

  if (profitRate >= strategyConfig.takeProfitPercent) {
    return {
      symbol: updatedPosition.symbol,
      action: "SELL",
      entryPrice: updatedPosition.entryPrice,
      currentPrice,
      highestPrice: updatedPosition.highestPrice,
      quantity: updatedPosition.quantity,
      profitRate: Number(profitRate.toFixed(2)),
      drawdownFromHigh: Number(drawdownFromHigh.toFixed(2)),
      reason: `강제 익절 발동 (+${profitRate.toFixed(2)}%)`,
    };
  }

  if (
    profitRate >= strategyConfig.trailingStartPercent &&
    drawdownFromHigh <= strategyConfig.trailingDropPercent
  ) {
    return {
      symbol: updatedPosition.symbol,
      action: "SELL",
      entryPrice: updatedPosition.entryPrice,
      currentPrice,
      highestPrice: updatedPosition.highestPrice,
      quantity: updatedPosition.quantity,
      profitRate: Number(profitRate.toFixed(2)),
      drawdownFromHigh: Number(drawdownFromHigh.toFixed(2)),
      reason: `트레일링 스탑 발동 / 수익 ${profitRate.toFixed(
        2
      )}% / 고점대비 ${drawdownFromHigh.toFixed(2)}%`,
    };
  }

  return {
    symbol: updatedPosition.symbol,
    action: "HOLD",
    entryPrice: updatedPosition.entryPrice,
    currentPrice,
    highestPrice: updatedPosition.highestPrice,
    quantity: updatedPosition.quantity,
    profitRate: Number(profitRate.toFixed(2)),
    drawdownFromHigh: Number(drawdownFromHigh.toFixed(2)),
    reason: `보유 유지 / 수익률 ${profitRate.toFixed(2)}%`,
  };
}

export function syncHighestPrices(
  prices: Record<string, number>
): StoredPosition[] {
  const positions = loadPositions();

  const updated = positions.map((position) => {
    const currentPrice = prices[position.symbol];

    if (!currentPrice) {
      return position;
    }

    return updatePositionHighPrice(position, currentPrice);
  });

  savePositions(updated);

  return updated;
}