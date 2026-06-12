import { buyMarket, isDryRun } from "../../engine/upbitClient";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const market = body.market;
    const amount = Number(body.amount ?? 10000);

    if (!market) {
      return Response.json(
        {
          success: false,
          message: "market 값이 없습니다.",
        },
        { status: 400 }
      );
    }

    if (!Number.isFinite(amount) || amount < 5000) {
      return Response.json(
        {
          success: false,
          message: "매수 금액은 최소 5,000원 이상이어야 합니다.",
        },
        { status: 400 }
      );
    }

    const orderResult = await buyMarket({
      market,
      amount,
    });

    return Response.json({
      success: true,
      mode: isDryRun() ? "DRY_RUN" : "REAL_ORDER",
      market,
      amount,
      orderResult,
    });
  } catch (err: any) {
    console.error("Buy API 오류", err);

    return Response.json(
      {
        success: false,
        error: err.message ?? "매수 요청 실패",
      },
      { status: 500 }
    );
  }
}