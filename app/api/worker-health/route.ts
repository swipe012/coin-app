import { NextResponse } from "next/server";
import { loadSystemLogs } from "../../engine/systemLogger";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const logs = loadSystemLogs();

    const autoRunLogs = logs.filter(
      (log) => log.source === "AUTO_RUN"
    );

    const errors = autoRunLogs.filter(
      (log) => log.level === "ERROR"
    );

    const warnings = autoRunLogs.filter(
      (log) => log.level === "WARN"
    );

    const lastLog = autoRunLogs[autoRunLogs.length - 1] ?? null;

    const lastRunAt = lastLog ? new Date(lastLog.time).getTime() : null;
    const now = Date.now();

    const secondsSinceLastRun =
      lastRunAt !== null ? Math.floor((now - lastRunAt) / 1000) : null;

    let health = "UNKNOWN";
    let message = "자동 실행 로그가 아직 없습니다.";

    if (lastLog && secondsSinceLastRun !== null) {
      if (secondsSinceLastRun <= 120 && errors.length === 0) {
        health = "HEALTHY";
        message = "worker가 정상적으로 자동 실행 중입니다.";
      } else if (secondsSinceLastRun <= 300) {
        health = "WARNING";
        message = "최근 실행은 있으나 주의가 필요합니다.";
      } else {
        health = "STALE";
        message = "최근 자동 실행 기록이 오래되었습니다. worker 상태 확인이 필요합니다.";
      }
    }

    if (errors.length > 0) {
      health = "ERROR";
      message = "자동 실행 중 에러 로그가 있습니다.";
    }

    return NextResponse.json({
      success: true,
      health,
      message,
      stats: {
        totalAutoRunLogs: autoRunLogs.length,
        warningCount: warnings.length,
        errorCount: errors.length,
        secondsSinceLastRun,
      },
      lastLog,
      updatedAt: new Date().toISOString(),
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error.message ?? "worker 상태 진단 실패",
      },
      { status: 500 }
    );
  }
}