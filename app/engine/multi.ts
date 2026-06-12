export async function getMultiTimeframe(
  market: string
) {
  try {
    // =====================
    // 1분봉
    // =====================

    const res1 =
      await fetch(
        `https://api.upbit.com/v1/candles/minutes/1?market=${market}&count=30`
      );

    const minute1 =
      await res1.json();

    // =====================
    // 5분봉
    // =====================

    const res5 =
      await fetch(
        `https://api.upbit.com/v1/candles/minutes/5?market=${market}&count=30`
      );

    const minute5 =
      await res5.json();

    const last1 =
      minute1[0]
        ?.trade_price || 0;

    const prev1 =
      minute1[5]
        ?.trade_price || 0;

    const last5 =
      minute5[0]
        ?.trade_price || 0;

    const prev5 =
      minute5[5]
        ?.trade_price || 0;

    const trend1 =
      last1 > prev1;

    const trend5 =
      last5 > prev5;

    return {
      trend1,

      trend5,
    };
  } catch (err) {
    console.log(err);

    return {
      trend1: false,

      trend5: false,
    };
  }
}