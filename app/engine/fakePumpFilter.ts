export function detectFakePump(

  closes: number[]
) {

  if (
    closes.length < 10
  ) {

    return false;
  }

  const latest =

    closes[
      closes.length - 1
    ];

  const prev =

    closes[
      closes.length - 2
    ];

  const prev2 =

    closes[
      closes.length - 3
    ];

  // 최근 급등률
  const recentPump =

    (
      (
        latest - prev2
      ) /

      prev2
    ) *

    100;

  // 현재 음봉 전환
  const bearishTurn =

    latest < prev;

  // 과도한 급등
  const tooMuchPump =

    recentPump > 5;

  // 가짜 펌핑 조건
  if (

    tooMuchPump &&

    bearishTurn
  ) {

    return true;
  }

  return false;
}