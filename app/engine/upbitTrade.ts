import crypto from "crypto";

const accessKey =
  process.env
    .NEXT_PUBLIC_UPBIT_ACCESS_KEY!;

const secretKey =
  process.env
    .NEXT_PUBLIC_UPBIT_SECRET_KEY!;

// =====================
// JWT 생성
// =====================

function createJWT(
  query = ""
) {

  const payload: any = {

    access_key:
      accessKey,

    nonce:
      crypto.randomUUID(),
  };

  if (
    query
  ) {

    const hash =
      crypto
        .createHash(
          "sha512"
        )

        .update(query)

        .digest("hex");

    payload.query_hash =
      hash;

    payload.query_hash_alg =
      "SHA512";
  }

  const header =
    Buffer.from(

      JSON.stringify({
        alg: "HS256",

        typ: "JWT",
      })
    ).toString(
      "base64url"
    );

  const body =
    Buffer.from(

      JSON.stringify(
        payload
      )
    ).toString(
      "base64url"
    );

  const signature =
    crypto
      .createHmac(

        "sha256",

        secretKey
      )

      .update(
        `${header}.${body}`
      )

      .digest(
        "base64url"
      );

  return `${header}.${body}.${signature}`;
}

// =====================
// 잔고 조회
// =====================

export async function getBalances() {

  try {

    const token =
      createJWT();

    const res =
      await fetch(

        "https://api.upbit.com/v1/accounts",

        {

          headers: {

            Authorization:
              `Bearer ${token}`,
          },
        }
      );

    const data =
      await res.json();

    return data;
  }

  catch (
    err
  ) {

    console.log(
      "잔고 조회 실패",
      err
    );

    return [];
  }
}

// =====================
// 시장가 매수
// =====================

export async function buyMarketOrder(

  market: string,

  price: number
) {

  try {

    // 최소 주문 체크
    if (
      price < 5000
    ) {

      console.log(
        "최소 주문 금액 부족"
      );

      return null;
    }

    const query =
      new URLSearchParams({

        market,

        side: "bid",

        price:
          price.toString(),

        ord_type:
          "price",
      }).toString();

    const token =
      createJWT(
        query
      );

    const res =
      await fetch(

        "https://api.upbit.com/v1/orders",

        {

          method:
            "POST",

          headers: {

            Authorization:
              `Bearer ${token}`,

            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({

            market,

            side: "bid",

            price,

            ord_type:
              "price",
          }),
        }
      );

    const data =
      await res.json();

    // =====================
    // 실패 처리
    // =====================

    if (
      data.error
    ) {

      console.log(

        "매수 실패",

        data.error
      );

      return null;
    }

    console.log(

      "매수 성공",

      data
    );

    return data;
  }

  catch (
    err
  ) {

    console.log(
      "매수 오류",
      err
    );

    return null;
  }
}

// =====================
// 시장가 매도
// =====================

export async function sellMarketOrder(

  market: string,

  volume: number
) {

  try {

    const query =
      new URLSearchParams({

        market,

        side: "ask",

        volume:
          volume.toString(),

        ord_type:
          "market",
      }).toString();

    const token =
      createJWT(
        query
      );

    const res =
      await fetch(

        "https://api.upbit.com/v1/orders",

        {

          method:
            "POST",

          headers: {

            Authorization:
              `Bearer ${token}`,

            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({

            market,

            side: "ask",

            volume,

            ord_type:
              "market",
          }),
        }
      );

    const data =
      await res.json();

    if (
      data.error
    ) {

      console.log(

        "매도 실패",

        data.error
      );

      return null;
    }

    console.log(

      "매도 성공",

      data
    );

    return data;
  }

  catch (
    err
  ) {

    console.log(
      "매도 오류",
      err
    );

    return null;
  }
}