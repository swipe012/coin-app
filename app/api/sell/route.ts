import crypto from "crypto";

const ACCESS_KEY =
  process.env
    .UPBIT_ACCESS_KEY!;

const SECRET_KEY =
  process.env
    .UPBIT_SECRET_KEY!;

export async function POST(
  req: Request
) {
  try {
    const body =
      await req.json();

    const market =
      body.market;

    const jwt =
      require("jsonwebtoken");

    // KRW-BTC → BTC 추출
    const currency =
      market.replace(
        "KRW-",
        ""
      );

    // 잔고 조회
    const balancePayload =
      {
        access_key:
          ACCESS_KEY,

        nonce:
          crypto.randomUUID(),
      };

    const balanceToken =
      jwt.sign(
        balancePayload,
        SECRET_KEY
      );

    const balanceRes =
      await fetch(
        "https://api.upbit.com/v1/accounts",
        {
          headers: {
            Authorization: `Bearer ${balanceToken}`,
          },
        }
      );

    const balances =
      await balanceRes.json();

    const target =
      balances.find(
        (b: any) =>
          b.currency ===
          currency
      );

    const balance =
      Number(
        target?.balance || 0
      );

    // 보유수량 없음
    if (
      balance <= 0
    ) {
      return Response.json({
        error:
          "보유 수량 없음",
      });
    }

    // 매도 주문
    const orderBody =
      new URLSearchParams({
        market,

        side: "ask",

        volume:
          balance.toString(),

        ord_type:
          "market",
      });

    const orderQuery =
      orderBody.toString();

    const queryHash =
      crypto
        .createHash(
          "sha512"
        )
        .update(
          orderQuery
        )
        .digest("hex");

    const orderPayload =
      {
        access_key:
          ACCESS_KEY,

        nonce:
          crypto.randomUUID(),

        query_hash:
          queryHash,

        query_hash_alg:
          "SHA512",
      };

    const orderToken =
      jwt.sign(
        orderPayload,
        SECRET_KEY
      );

    const sellRes =
      await fetch(
        "https://api.upbit.com/v1/orders",
        {
          method: "POST",

          headers: {
            Authorization: `Bearer ${orderToken}`,

            "Content-Type":
              "application/x-www-form-urlencoded",
          },

          body: orderQuery,
        }
      );

    const sellData =
      await sellRes.json();

    return Response.json({
      success: true,

      market,

      balance,

      sellData,
    });
  } catch (err: any) {
    return Response.json({
      error: err.message,
    });
  }
}