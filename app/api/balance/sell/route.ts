import jwt from "jsonwebtoken";
import { v4 as uuidv4 } from "uuid";
import crypto from "crypto";

export async function POST() {
  try {
    const accessKey =
      process.env.UPBIT_ACCESS_KEY!;

    const secretKey =
      process.env.UPBIT_SECRET_KEY!;

    const body = {
      market: "KRW-BTC",
      side: "ask",
      volume: "0.00001",
      ord_type: "market",
    };

    const query =
      new URLSearchParams(
        body
      ).toString();

    const hash =
      crypto
        .createHash("sha512")
        .update(query, "utf-8")
        .digest("hex");

    const payload = {
      access_key: accessKey,
      nonce: uuidv4(),
      query_hash: hash,
      query_hash_alg:
        "SHA512",
    };

    const token = jwt.sign(
      payload,
      secretKey
    );

    const response =
      await fetch(
        "https://api.upbit.com/v1/orders",
        {
          method: "POST",
          headers: {
            Authorization:
              `Bearer ${token}`,
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify(
            body
          ),
        }
      );

    const data =
      await response.json();

    return Response.json(data);
  } catch (err: any) {
    return Response.json({
      error: err.message,
    });
  }
}