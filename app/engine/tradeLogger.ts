import fs from "fs";
import path from "path";

export type TradeLog = {
  id: string;
  time: string;

  type: "BUY" | "SELL";
  market: string;

  price?: number;
  amount?: number;
  volume?: string;

  score?: number;
  rsi?: number;
  marketState?: string;

  reason?: string;
  explain?: string;

  mode: "DRY_RUN" | "REAL_ORDER";
};

const DATA_DIR = path.join(process.cwd(), "data");
const TRADE_LOG_FILE = path.join(DATA_DIR, "trades.json");

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

export function loadTradeLogs(): TradeLog[] {
  try {
    ensureDataDir();

    if (!fs.existsSync(TRADE_LOG_FILE)) {
      return [];
    }

    const raw = fs.readFileSync(TRADE_LOG_FILE, "utf-8");

    if (!raw.trim()) {
      return [];
    }

    return JSON.parse(raw);
  } catch (error) {
    console.error("[tradeLogger] load error", error);
    return [];
  }
}

export function saveTradeLogs(logs: TradeLog[]) {
  ensureDataDir();

  fs.writeFileSync(
    TRADE_LOG_FILE,
    JSON.stringify(logs, null, 2),
    "utf-8"
  );
}

export function saveTradeLog(log: Omit<TradeLog, "id" | "time">) {
  const logs = loadTradeLogs();

  const newLog: TradeLog = {
    id: crypto.randomUUID(),
    time: new Date().toISOString(),
    ...log,
  };

  logs.push(newLog);

  const limitedLogs = logs.slice(-1000);

  saveTradeLogs(limitedLogs);

  return newLog;
}