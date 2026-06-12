import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { v4 as uuidv4 } from 'uuid';
import jwt from 'jsonwebtoken';

export async function GET() {
  const access_key = process.env.UPBIT_ACCESS_KEY;
  const secret_key = process.env.UPBIT_SECRET_KEY;

  const payload = {
    access_key: access_key,
    nonce: uuidv4(),
  };

  const token = jwt.sign(payload, secret_key!);

  try {
    const response = await fetch('https://api.upbit.com/v1/accounts', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: '잔고 로드 실패' }, { status: 500 });
  }
}