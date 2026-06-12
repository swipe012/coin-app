import crypto from "crypto";
import jwt from "jsonwebtoken";
import { v4 as uuidv4 } from "uuid";
import querystring from "querystring";

const ACCESS_KEY = process.env.UPBIT_ACCESS_KEY || "";
const SECRET_KEY = process.env.UPBIT_SECRET_KEY || "";

const DRY_RUN = process.env.UPBIT_DRY_RUN !== "false";
const REAL_ORDER_CONFIRM = process.env.REAL_ORDER_CONFIRM === "YES_I_UNDERSTAND";

type BuyOrderInput = {
  market: string;
  amount: number;
};

type SellOrderInput = {
  market: string;
  volume: string;
};

function createToken(query?: Record<string, string>) {
  if (!ACCESS_KEY || !SECRET_KEY) {
    throw new Error("UPBIT_ACCESS_KEY 또는 UPBIT_SECRET_KEY가 없습니다.");
  }

  const payload: any = {
    access_key: ACCESS_KEY,
    nonce: uuidv4(),
  };

  if (query) {
    const queryString = querystring.stringify(query);

    const queryHash = crypto
      .createHash("sha512")
      .update(queryString, "utf-8")
      .digest("hex");

    payload.query_hash = queryHash;
    payload.query_hash_alg = "SHA512";
  }

  return jwt.sign(payload, SECRET_KEY);
}

function assertRealOrderAllowed() {
  if (!DRY_RUN && !REAL_ORDER_CONFIRM) {
    throw new Error(
      "실제 주문 차단됨: UPBIT_DRY_RUN=false 상태에서는 REAL_ORDER_CONFIRM=YES_I_UNDERSTAND 설정이 필요합니다."
    );
  }
}

async function upbitGet(path: string) {
  const token = createToken();

  const res = await fetch(`https://api.upbit.com${path}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data?.error?.message || "업비트 조회 실패");
  }

  return data;
}

async function sendOrder(body: Record<string, string>) {
  assertRealOrderAllowed();

  const token = createToken(body);

  const res = await fetch("https://api.upbit.com/v1/orders", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data?.error?.message || "업비트 주문 실패");
  }

  return data;
}

export async function getAccounts() {
  if (DRY_RUN) {
    return [
      {
        currency: "KRW",
        balance: process.env.DRY_RUN_KRW_BALANCE || "100000",
        locked: "0",
        avg_buy_price: "0",
      },
    ];
  }

  return upbitGet("/v1/accounts");
}

export async function getKrwBalance() {
  const accounts = await getAccounts();

  const krw = accounts.find((item: any) => item.currency === "KRW");

  return Number(krw?.balance ?? 0);
}

export function calculateBuyAmount(krwBalance: number) {
  const minOrderAmount = 5000;
  const maxBuyAmount = Number(process.env.MAX_BUY_AMOUNT ?? 10000);
  const buyRatio = Number(process.env.BUY_RATIO ?? 0.1);

  const amount = Math.floor(krwBalance * buyRatio);
  const finalAmount = Math.min(amount, maxBuyAmount);

  if (finalAmount < minOrderAmount) {
    return 0;
  }

  return finalAmount;
}

export async function buyMarket({ market, amount }: BuyOrderInput) {
  const body = {
    market,
    side: "bid",
    price: String(amount),
    ord_type: "price",
  };

  if (DRY_RUN) {
    console.log("[DRY_RUN BUY]", body);

    return {
      dryRun: true,
      type: "BUY",
      ...body,
    };
  }

  return sendOrder(body);
}

export async function sellMarket({ market, volume }: SellOrderInput) {
  const body = {
    market,
    side: "ask",
    volume,
    ord_type: "market",
  };

  if (DRY_RUN) {
    console.log("[DRY_RUN SELL]", body);

    return {
      dryRun: true,
      type: "SELL",
      ...body,
    };
  }

  return sendOrder(body);
}

export function isDryRun() {
  return DRY_RUN;
}

export function isRealOrderConfirmed() {
  return REAL_ORDER_CONFIRM;
}