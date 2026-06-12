export type StrategyConfig = {
  tradingEnabled: boolean;

  minBuyScore: number;
  minBuyRsi: number;
  maxBuyRsi: number;

  blockBearMarketBuy: boolean;
  maxEntryCoins: number;

  stopLossPercent: number;
  takeProfitPercent: number;
  trailingStartPercent: number;
  trailingDropPercent: number;

  fakePumpBlock: boolean;
};

export const strategyConfig: StrategyConfig = {
  tradingEnabled: process.env.TRADING_ENABLED !== "false",

  minBuyScore: Number(process.env.STRATEGY_MIN_BUY_SCORE ?? 90),
  minBuyRsi: Number(process.env.STRATEGY_MIN_BUY_RSI ?? 40),
  maxBuyRsi: Number(process.env.STRATEGY_MAX_BUY_RSI ?? 70),

  blockBearMarketBuy: process.env.STRATEGY_BLOCK_BEAR_BUY !== "false",
  maxEntryCoins: Number(process.env.STRATEGY_MAX_ENTRY_COINS ?? 3),

  stopLossPercent: Number(process.env.STRATEGY_STOP_LOSS ?? -2),
  takeProfitPercent: Number(process.env.STRATEGY_TAKE_PROFIT ?? 7),
  trailingStartPercent: Number(process.env.STRATEGY_TRAILING_START ?? 3),
  trailingDropPercent: Number(process.env.STRATEGY_TRAILING_DROP ?? -2),

  fakePumpBlock: process.env.STRATEGY_FAKE_PUMP_BLOCK !== "false",
};