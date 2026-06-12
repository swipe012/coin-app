export function calculateBuyAmount(
  balance: number,
  score: number
) {
  if (score >= 120) {
    return balance * 0.4;
  }

  if (score >= 100) {
    return balance * 0.3;
  }

  if (score >= 90) {
    return balance * 0.2;
  }

  return balance * 0.1;
}