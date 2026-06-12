import fs from "fs";
import path from "path";

export type SystemLog = {
  id: string;
  time: string;
  level: "INFO" | "WARN" | "ERROR";
  source: string;
  message: string;
  data?: any;
};

const DATA_DIR = path.join(process.cwd(), "data");
const SYSTEM_LOG_FILE = path.join(DATA_DIR, "system-logs.json");

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

export function loadSystemLogs(): SystemLog[] {
  try {
    ensureDataDir();

    if (!fs.existsSync(SYSTEM_LOG_FILE)) {
      return [];
    }

    const raw = fs.readFileSync(SYSTEM_LOG_FILE, "utf-8");

    if (!raw.trim()) {
      return [];
    }

    return JSON.parse(raw);
  } catch (error) {
    console.error("[systemLogger] load error", error);
    return [];
  }
}

export function saveSystemLog(log: Omit<SystemLog, "id" | "time">) {
  const logs = loadSystemLogs();

  const newLog: SystemLog = {
    id: crypto.randomUUID(),
    time: new Date().toISOString(),
    ...log,
  };

  logs.push(newLog);

  const limitedLogs = logs.slice(-500);

  fs.writeFileSync(
    SYSTEM_LOG_FILE,
    JSON.stringify(limitedLogs, null, 2),
    "utf-8"
  );

  return newLog;
}