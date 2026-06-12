import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { v4 as uuidv4 } from 'uuid';
import sign from 'jsonwebtoken';

export async function POST(req: Request) {
  try {
    const { market, price } = await req.json();
    
    const access_key = process.env.UPBIT_ACCESS_KEY;
    const secret_key = process.env.UPBIT_SECRET_KEY;

    const body = {
      market: market,
      side: 'bid', // 매수
      price: price.toString(), // 얼마치 살건지 (예: 5000)
      ord_type: 'price', // 시장가 매수
    };

    const query = new URLSearchParams(body).toString();
    const hash = crypto.createHash('sha512');
    const queryHash = hash.update(query, 'utf-8').digest('hex');

    const payload = {
      access_key: access_key,
      nonce: uuidv4(),
      query_hash: queryHash,
      query_hash_alg: 'SHA512',
    };

    const token = sign.sign(payload, secret_key!);

    const res = await fetch('https://api.upbit.com/v1/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    });

    const result = await res.json();
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json({ error: '주문 실패' }, { status: 500 });
  }
}