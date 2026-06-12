"use client";

import { useEffect, useState } from "react";

type DashboardData = {
  success: boolean;
  mode: string;
  updatedAt: string;
  systemStatus: {
    status: string;
    tradingEnabled: boolean;
    dryRun: boolean;
    realOrderEnabled: boolean;
    realOrderConfirmed: boolean;
    warning: string;
    engine: Record<string, string>;
  };
  positions: {
    count: number;
    totalProfitKrw: number;
    avgProfitRate: number;
    items: any[];
  };
  tradeSummary: {
    totalTrades: number;
    buyCount: number;
    sellCount: number;
    ignoredTestLogs: number;
    avgBuyScore: number;
    avgBuyRsi: number;
    recentLogs: any[];
  };
  performance: {
    closedTrades: number;
    wins: number;
    losses: number;
    winRate: number;
    totalProfitKrw: number;
    avgProfitRate: number;
    unmatchedBuyCount: number;
    unmatchedSellCount: number;
    recentClosedTrades: any[];
  };
  performanceAdvice: {
    strengths: string[];
    problems: string[];
    suggestions: string[];
    cautions: string[];
  };
  systemLogs: {
    count: number;
    infoCount: number;
    warnCount: number;
    errorCount: number;
    recentLogs: any[];
  };
  strategyConfig: any;
  strategyHealth: {
    status: string;
    strengths: string[];
    warnings: string[];
  };
  automation: any;
};

export default function Home() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState("");
  const [lastRefresh, setLastRefresh] = useState("");
  const [lastActionResult, setLastActionResult] = useState("");

  const loadDashboard = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/dashboard", { cache: "no-store" });
      const json = await res.json();
      setData(json);
      setLastRefresh(new Date().toLocaleTimeString());
    } catch (error) {
      console.error("Dashboard load error", error);
    } finally {
      setLoading(false);
    }
  };

  const runAction = async (name: string, url: string) => {
    try {
      setActionLoading(name);
      setLastActionResult("");

      const res = await fetch(url, { cache: "no-store" });
      const json = await res.json();

      setLastActionResult(
        `${name} 완료 / success: ${json.success === true ? "true" : "false"}`
      );

      await loadDashboard();
    } catch (error: any) {
      setLastActionResult(`${name} 실패: ${error.message ?? "알 수 없는 오류"}`);
    } finally {
      setActionLoading("");
    }
  };

  useEffect(() => {
    loadDashboard();
    const timer = setInterval(loadDashboard, 10000);
    return () => clearInterval(timer);
  }, []);

  const modeColor =
    data?.mode === "REAL_ORDER" ? "bg-red-600" : "bg-green-600";

  const tradingColor =
    data?.systemStatus.tradingEnabled ? "bg-green-600" : "bg-yellow-600";

  const profitColor =
    (data?.positions.totalProfitKrw ?? 0) >= 0
      ? "text-green-400"
      : "text-red-400";

  const performanceColor =
    (data?.performance.totalProfitKrw ?? 0) >= 0
      ? "text-green-400"
      : "text-red-400";

  const dangerMode =
    data?.systemStatus.realOrderEnabled &&
    !data?.systemStatus.realOrderConfirmed;

  return (
    <main className="min-h-screen bg-black text-white p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold">
              업비트 AI 자동매매 엔진
            </h1>
            <p className="text-gray-400 mt-1">
              DRY_RUN / 수익률 추적 / 전략분석 / 자동실행 대시보드
            </p>
          </div>

          <div className="flex flex-wrap gap-2 items-center">
            <span className={`px-3 py-1 rounded-full text-sm ${modeColor}`}>
              {data?.mode ?? "LOADING"}
            </span>

            <span className={`px-3 py-1 rounded-full text-sm ${tradingColor}`}>
              TRADING {data?.systemStatus.tradingEnabled ? "ON" : "OFF"}
            </span>

            <button
              onClick={loadDashboard}
              className="px-4 py-2 bg-white text-black rounded-lg font-semibold"
            >
              {loading ? "갱신 중..." : "새로고침"}
            </button>
          </div>
        </header>

        <section
          className={`border rounded-2xl p-5 ${
            dangerMode
              ? "bg-red-950 border-red-700"
              : "bg-zinc-950 border-gray-800"
          }`}
        >
          <h2 className="text-xl font-bold mb-4">시스템 상태</h2>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-3">
            <Info label="상태" value={data?.systemStatus.status ?? "-"} />
            <Info
              label="자동매매"
              value={data?.systemStatus.tradingEnabled ? "ON" : "OFF"}
            />
            <Info label="DRY_RUN" value={data?.systemStatus.dryRun ? "ON" : "OFF"} />
            <Info
              label="실제 주문"
              value={data?.systemStatus.realOrderEnabled ? "ON" : "OFF"}
            />
            <Info
              label="실주문 승인"
              value={data?.systemStatus.realOrderConfirmed ? "YES" : "NO"}
            />
            <Info label="엔진" value="READY" />
          </div>

          <p
            className={`text-sm mt-4 ${
              dangerMode ? "text-red-300" : "text-yellow-400"
            }`}
          >
            {data?.systemStatus.warning}
          </p>

          <div className="grid grid-cols-2 md:grid-cols-6 gap-2 mt-4 text-sm">
            {data?.systemStatus.engine &&
              Object.entries(data.systemStatus.engine).map(([key, value]) => (
                <div
                  key={key}
                  className="bg-black border border-gray-800 rounded-lg p-2"
                >
                  <div className="text-gray-500">{key}</div>
                  <div className="text-green-400 font-semibold">{value}</div>
                </div>
              ))}
          </div>
        </section>

        <section className="bg-zinc-950 border border-gray-800 rounded-2xl p-5">
          <h2 className="text-xl font-bold mb-4">수동 실행</h2>

          <div className="flex flex-wrap gap-3">
            <ActionButton
              label="자동 실행 1회"
              loading={actionLoading === "자동 실행"}
              onClick={() => runAction("자동 실행", "/api/auto-run")}
            />

            <ActionButton
              label="스캐너 실행"
              loading={actionLoading === "스캐너"}
              onClick={() => runAction("스캐너", "/api/scanner")}
            />

            <ActionButton
              label="매도 체크"
              loading={actionLoading === "매도 체크"}
              onClick={() => runAction("매도 체크", "/api/check-sell")}
            />
          </div>

          {lastActionResult && (
            <p className="text-sm text-gray-400 mt-3">{lastActionResult}</p>
          )}
        </section>

        <section className="grid grid-cols-1 md:grid-cols-6 gap-4">
          <Card title="보유 포지션" value={`${data?.positions.count ?? 0}개`} />
          <Card
            title="평가손익"
            value={`${(data?.positions.totalProfitKrw ?? 0).toLocaleString()}원`}
            valueClassName={profitColor}
          />
          <Card
            title="실현손익"
            value={`${(data?.performance.totalProfitKrw ?? 0).toLocaleString()}원`}
            valueClassName={performanceColor}
          />
          <Card
            title="승률"
            value={`${data?.performance.winRate ?? 0}%`}
          />
          <Card
            title="거래 로그"
            value={`${data?.tradeSummary.totalTrades ?? 0}건`}
          />
          <Card
            title="운영 오류"
            value={`${data?.systemLogs.errorCount ?? 0}건`}
            valueClassName={
              (data?.systemLogs.errorCount ?? 0) > 0
                ? "text-red-400"
                : "text-green-400"
            }
          />
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Panel title="현재 포지션">
            {data?.positions.items.length ? (
              <div className="space-y-3">
                {data.positions.items.map((p) => {
                  const isProfit = (p.profitRate ?? 0) >= 0;

                  return (
                    <div
                      key={p.symbol}
                      className="border border-gray-800 rounded-xl p-4 bg-zinc-950"
                    >
                      <div className="flex justify-between items-center">
                        <strong>{p.symbol}</strong>
                        <span
                          className={
                            isProfit ? "text-green-400" : "text-red-400"
                          }
                        >
                          {p.profitRate}% / {p.profitKrw?.toLocaleString()}원
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-sm text-gray-400 mt-3">
                        <div>진입가: {p.entryPrice?.toLocaleString()}</div>
                        <div>현재가: {p.currentPrice?.toLocaleString()}</div>
                        <div>최고가: {p.highestPrice?.toLocaleString()}</div>
                        <div>수량: {Number(p.quantity).toFixed(6)}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <Empty text="보유 포지션 없음" />
            )}
          </Panel>

          <Panel title="성과 요약">
            <div className="grid grid-cols-2 gap-3 text-sm">
              <Info label="종료 거래" value={`${data?.performance.closedTrades ?? 0}건`} />
              <Info label="승 / 패" value={`${data?.performance.wins ?? 0} / ${data?.performance.losses ?? 0}`} />
              <Info label="승률" value={`${data?.performance.winRate ?? 0}%`} />
              <Info label="평균 손익률" value={`${data?.performance.avgProfitRate ?? 0}%`} />
              <Info label="미청산 BUY" value={`${data?.performance.unmatchedBuyCount ?? 0}건`} />
              <Info label="단독 SELL" value={`${data?.performance.unmatchedSellCount ?? 0}건`} />
            </div>
          </Panel>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Panel title="전략 설정">
            <div className="grid grid-cols-2 gap-3 text-sm">
              <Info
                label="자동매매"
                value={data?.strategyConfig.tradingEnabled ? "ON" : "OFF"}
              />
              <Info label="BUY 최소 점수" value={data?.strategyConfig.minBuyScore} />
              <Info
                label="RSI 범위"
                value={`${data?.strategyConfig.minBuyRsi} ~ ${data?.strategyConfig.maxBuyRsi}`}
              />
              <Info
                label="최대 진입"
                value={`${data?.strategyConfig.maxEntryCoins}개`}
              />
              <Info label="손절" value={`${data?.strategyConfig.stopLossPercent}%`} />
              <Info label="익절" value={`${data?.strategyConfig.takeProfitPercent}%`} />
              <Info
                label="트레일링"
                value={`${data?.strategyConfig.trailingStartPercent}% / ${data?.strategyConfig.trailingDropPercent}%`}
              />
            </div>
          </Panel>

          <Panel title="AI 성과 조언">
            <AdviceBlock
              title="문제점"
              items={data?.performanceAdvice.problems ?? []}
              color="text-red-400"
              empty="문제점 없음"
            />

            <AdviceBlock
              title="추천"
              items={data?.performanceAdvice.suggestions ?? []}
              color="text-blue-400"
              empty="추천 없음"
            />

            <AdviceBlock
              title="주의"
              items={data?.performanceAdvice.cautions ?? []}
              color="text-yellow-400"
              empty="주의 없음"
            />
          </Panel>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Panel title="전략 강점">
            {data?.strategyHealth.strengths.length ? (
              <ul className="space-y-2 text-sm">
                {data.strategyHealth.strengths.map((item, index) => (
                  <li key={index} className="text-green-400">
                    ✅ {item}
                  </li>
                ))}
              </ul>
            ) : (
              <Empty text="강점 데이터 없음" />
            )}
          </Panel>

          <Panel title="전략 주의점">
            {data?.strategyHealth.warnings.length ? (
              <ul className="space-y-2 text-sm">
                {data.strategyHealth.warnings.map((item, index) => (
                  <li key={index} className="text-yellow-400">
                    ⚠️ {item}
                  </li>
                ))}
              </ul>
            ) : (
              <Empty text="주의점 없음" />
            )}
          </Panel>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Panel title="최근 거래 로그">
            {data?.tradeSummary.recentLogs.length ? (
              <div className="space-y-2">
                {data.tradeSummary.recentLogs.map((log) => (
                  <div
                    key={log.id}
                    className="border border-gray-800 rounded-lg p-3 text-sm bg-zinc-950"
                  >
                    <div className="flex justify-between">
                      <strong>
                        {log.type} / {log.market}
                      </strong>
                      <span className="text-gray-400">
                        {new Date(log.time).toLocaleString()}
                      </span>
                    </div>

                    <div className="text-gray-400 mt-1">
                      점수 {log.score} / RSI {log.rsi} / 이유 {log.reason}
                    </div>

                    {log.explain && (
                      <div className="text-xs text-blue-300 mt-2 leading-relaxed">
                        {log.explain}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <Empty text="실제 거래 로그 없음" />
            )}
          </Panel>

          <Panel title="최근 운영 로그">
            {data?.systemLogs.recentLogs.length ? (
              <div className="space-y-2">
                {data.systemLogs.recentLogs.map((log) => {
                  const levelColor =
                    log.level === "ERROR"
                      ? "text-red-400"
                      : log.level === "WARN"
                        ? "text-yellow-400"
                        : "text-green-400";

                  return (
                    <div
                      key={log.id}
                      className="border border-gray-800 rounded-lg p-3 text-sm bg-zinc-950"
                    >
                      <div className="flex justify-between">
                        <strong className={levelColor}>
                          {log.level} / {log.source}
                        </strong>
                        <span className="text-gray-400">
                          {new Date(log.time).toLocaleString()}
                        </span>
                      </div>
                      <div className="text-gray-400 mt-1">{log.message}</div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <Empty text="운영 로그 없음" />
            )}
          </Panel>
        </section>

        <footer className="text-xs text-gray-500">
          마지막 갱신: {lastRefresh || "-"} / API updatedAt:{" "}
          {data?.updatedAt ?? "-"}
        </footer>
      </div>
    </main>
  );
}

function ActionButton({
  label,
  loading,
  onClick,
}: {
  label: string;
  loading: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      className="px-4 py-2 bg-blue-600 hover:bg-blue-500 disabled:bg-gray-600 rounded-lg font-semibold"
    >
      {loading ? "실행 중..." : label}
    </button>
  );
}

function Card({
  title,
  value,
  valueClassName = "",
}: {
  title: string;
  value: any;
  valueClassName?: string;
}) {
  return (
    <div className="bg-zinc-950 border border-gray-800 rounded-2xl p-5">
      <p className="text-gray-400 text-sm">{title}</p>
      <p className={`text-2xl font-bold mt-2 ${valueClassName}`}>{value}</p>
    </div>
  );
}

function Panel({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="bg-zinc-950 border border-gray-800 rounded-2xl p-5">
      <h2 className="text-xl font-bold mb-4">{title}</h2>
      {children}
    </section>
  );
}

function Info({ label, value }: { label: string; value: any }) {
  return (
    <div className="bg-black rounded-lg p-3 border border-gray-800">
      <div className="text-gray-500">{label}</div>
      <div className="font-semibold mt-1">{value ?? "-"}</div>
    </div>
  );
}

function Empty({ text }: { text: string }) {
  return <p className="text-gray-500 text-sm">{text}</p>;
}

function AdviceBlock({
  title,
  items,
  color,
  empty,
}: {
  title: string;
  items: string[];
  color: string;
  empty: string;
}) {
  return (
    <div className="mb-4">
      <h3 className="font-semibold mb-2">{title}</h3>
      {items.length ? (
        <ul className="space-y-1 text-sm">
          {items.map((item, index) => (
            <li key={index} className={color}>
              • {item}
            </li>
          ))}
        </ul>
      ) : (
        <Empty text={empty} />
      )}
    </div>
  );
}