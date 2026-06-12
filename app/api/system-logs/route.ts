import { NextResponse } from "next/server";
import { loadSystemLogs } from "../../engine/systemLogger";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const logs = loadSystemLogs();

    const errorCount = logs.filter((log) => log.level === "ERROR").length;
    const warnCount = logs.filter((log) => log.level === "WARN").length;
    const infoCount = logs.filter((log) => log.level === "INFO").length;

    return NextResponse.json({
      success: true,
      count: logs.length,
      summary: {
        infoCount,
        warnCount,
        errorCount,
      },
      logs: logs.slice().reverse().slice(0, 100),
      updatedAt: new Date().toISOString(),
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error.message ?? "시스템 로그 조회 실패",
      },
      { status: 500 }
    );
  }
}