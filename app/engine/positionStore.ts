import fs from "fs";
import path from "path";

export type StoredPosition = {
  symbol: string;
  entryPrice: number;
  highestPrice: number;
  quantity: number;
  openedAt: number;
};

const DATA_DIR = path.join(process.cwd(), "data");
const POSITION_FILE = path.join(DATA_DIR, "positions.json");

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

export function loadPositions(): StoredPosition[] {
  try {
    ensureDataDir();

    if (!fs.existsSync(POSITION_FILE)) {
      return [];
    }

    const raw = fs.readFileSync(POSITION_FILE, "utf-8");

    if (!raw.trim()) {
      return [];
    }

    return JSON.parse(raw);
  } catch (error) {
    console.error("[positionStore] load error", error);
    return [];
  }
}

export function savePositions(positions: StoredPosition[]) {
  ensureDataDir();

  fs.writeFileSync(
    POSITION_FILE,
    JSON.stringify(positions, null, 2),
    "utf-8"
  );
}

export function addPosition(position: StoredPosition) {
  const positions = loadPositions();

  const exists = positions.some((item) => item.symbol === position.symbol);

  if (exists) {
    return positions;
  }

  const next = [...positions, position];

  savePositions(next);

  return next;
}

export function removePosition(symbol: string) {
  const positions = loadPositions();

  const next = positions.filter((item) => item.symbol !== symbol);

  savePositions(next);

  return next;
}

export function getStoredPosition(symbol: string) {
  const positions = loadPositions();

  return positions.find((item) => item.symbol === symbol) ?? null;
}