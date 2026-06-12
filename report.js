const fs = require("fs");
const path = require("path");

const file = path.join(__dirname, "data", "trades.json");

function readTrades() {
  if (!fs.existsSync(file)) return [];
  return JSON.parse(fs.readFileSync(file, "utf-8"));
}

function avg(list, key) {
  if (!list.length) return 0;
  return list.reduce((sum, x) => sum + Number(x[key] || 0), 0) / list.length;
}

function calc() {
  const trades = readTrades().sort((a, b) => new Date(a.time) - new Date(b.time));

  const buys = trades.filter((x) => x.type === "BUY");
  const sells = trades.filter((x) => x.type === "SELL");

  const openMap = {};
  const closed = [];

  for (const t of trades) {
    if (t.type === "BUY") {
      if (!openMap[t.market]) openMap[t.market] = [];
      openMap[t.market].push(t);
      continue;
    }

    if (t.type === "SELL") {
      const list = openMap[t.market] || [];
      if (list.length === 0) continue;

      const buy = list.shift();
      const buyPrice = Number(buy.price);
      const sellPrice = Number(t.price);
      const profitRate = ((sellPrice - buyPrice) / buyPrice) * 100;

      closed.push({
        market: t.market,
        buyTime: buy.time,
        sellTime: t.time,
        buyPrice,
        sellPrice,
        profitRate,
        result: profitRate > 0 ? "WIN" : "LOSS",
        sellReason: t.reason,
        mfe: Number(t.mfe ?? 0),
        mae: Number(t.mae ?? 0),
        realized: Number(t.realized ?? profitRate),
        captureRate: Number(t.captureRate ?? 0),
      });
    }
  }

  const wins = closed.filter((x) => x.profitRate > 0);
  const losses = closed.filter((x) => x.profitRate <= 0);

  const sum = closed.reduce((a, b) => a + b.profitRate, 0);
  const avgProfit = closed.length ? sum / closed.length : 0;

  console.log("========== AUTO TRADER REPORT ==========");
  console.log("총 로그:", trades.length);
  console.log("BUY:", buys.length);
  console.log("SELL:", sells.length);
  console.log("종료 거래:", closed.length);
  console.log("승리:", wins.length);
  console.log("패배:", losses.length);
  console.log("승률:", closed.length ? ((wins.length / closed.length) * 100).toFixed(2) + "%" : "0%");
  console.log("누적 손익률:", sum.toFixed(2) + "%");
  console.log("평균 손익률:", avgProfit.toFixed(2) + "%");
  console.log("평균 수익:", avg(wins, "profitRate").toFixed(2) + "%");
  console.log("평균 손실:", avg(losses, "profitRate").toFixed(2) + "%");
  console.log("");
  const reachedProfitZone = closed.filter((x) => x.mfe >= 2);
  const smartSells = closed.filter(
    (x) =>
      x.sellReason.includes("스마트 익절") ||
      x.sellReason.includes("약수익 보호") ||
      x.sellReason.includes("수익 보호")
  );

  console.log("========== TRADE QUALITY ==========");
  console.log("평균 MFE:", avg(closed, "mfe").toFixed(2) + "%");
  console.log("평균 MAE:", avg(closed, "mae").toFixed(2) + "%");
  console.log("평균 포착률:", avg(closed, "captureRate").toFixed(2) + "%");
  console.log("");
  console.log("========== PROFIT ZONE QUALITY ==========");
  console.log("MFE 2% 이상 거래:", reachedProfitZone.length);
  console.log("MFE 2% 이상 평균 실현:", avg(reachedProfitZone, "profitRate").toFixed(2) + "%");
  console.log("MFE 2% 이상 평균 포착률:", avg(reachedProfitZone, "captureRate").toFixed(2) + "%");
  console.log("스마트 청산 거래:", smartSells.length);
  console.log("스마트 청산 평균 실현:", avg(smartSells, "profitRate").toFixed(2) + "%");
  console.log("스마트 청산 평균 포착률:", avg(smartSells, "captureRate").toFixed(2) + "%");
  console.log("");

  console.log("최근 종료 거래 10개:");
  for (const x of closed.slice(-10)) {
    console.log(
      `${x.market} | ${x.result} | 실현 ${x.profitRate.toFixed(2)}% | MFE ${x.mfe.toFixed(2)}% | MAE ${x.mae.toFixed(2)}% | 포착 ${x.captureRate.toFixed(2)}% | 매수 ${x.buyPrice} → 매도 ${x.sellPrice} | ${x.sellReason}`
    );
  }
}

calc();
