import { NextResponse } from "next/server";
import { saveSystemLog } from "../../engine/systemLogger";

export const dynamic = "force-dynamic";

async function callLocalApi(path: string) {
  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

  const res = await fetch(`${baseUrl}${path}`, {
    cache: "no-store",
  });

  const data = await res.json();

  return {
    ok: res.ok,
    status: res.status,
    data,
  };
}

export async function GET() {
  try {
    saveSystemLog({
      level: "INFO",
      source: "AUTO_RUN",
      message: "자동 실행 시작",
    });

    const sellCheck = await callLocalApi("/api/check-sell");

    saveSystemLog({
      level: sellCheck.ok ? "INFO" : "WARN",
      source: "AUTO_RUN",
      message: "매도 체크 실행 완료",
      data: {
        ok: sellCheck.ok,
        status: sellCheck.status,
      },
    });

    const scanner = await callLocalApi("/api/scanner");

    saveSystemLog({
      level: scanner.ok ? "INFO" : "WARN",
      source: "AUTO_RUN",
      message: "스캐너 실행 완료",
      data: {
        ok: scanner.ok,
        status: scanner.status,
      },
    });

    const response = {
      success: true,
      mode: "AUTO_RUN",
      updatedAt: new Date().toISOString(),
      steps: {
        sellCheck,
        scanner,
      },
    };

    saveSystemLog({
      level: "INFO",
      source: "AUTO_RUN",
      message: "자동 실행 완료",
      data: {
        success: true,
      },
    });

    return NextResponse.json(response);
  } catch (error: any) {
    saveSystemLog({
      level: "ERROR",
      source: "AUTO_RUN",
      message: "자동 실행 실패",
      data: {
        error: error.message ?? "알 수 없는 오류",
      },
    });

    console.error("Auto Run 오류", error);

    return NextResponse.json(
      {
        success: false,
        error: error.message ?? "자동 실행 실패",
      },
      { status: 500 }
    );
  }
}