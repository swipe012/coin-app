import { NextResponse } from 'next/server';

export async function GET() {
  const targetMarkets = "KRW-BTC,KRW-ETH,KRW-XRP,KRW-SOL,KRW-DOGE,KRW-ADA,KRW-STX,KRW-AVAX,KRW-SHIB,KRW-DOT,KRW-TRX,KRW-LINK,KRW-ETC,KRW-APT,KRW-ARB,KRW-SUI,KRW-NEAR,KRW-ALGO,KRW-FLOW,KRW-SAND";
  
  try {
    const response = await fetch(`https://api.upbit.com/v1/ticker?markets=${targetMarkets}`, {
      next: { revalidate: 0 } // 캐시 방지
    });
    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 });
  }
}