import { readFile } from "node:fs/promises";
import path from "node:path";

const DATA_DIR = path.join(process.cwd(), "public", "data");
const MAX_EQUITY_POINTS = 450;

async function readJson(fileName) {
  const filePath = path.join(DATA_DIR, fileName);
  const content = await readFile(filePath, "utf8");
  return JSON.parse(content);
}

function samplePoints(points, maxPoints = MAX_EQUITY_POINTS) {
  if (points.length <= maxPoints) {
    return points;
  }

  const step = Math.ceil(points.length / maxPoints);
  return points.filter((_, index) => index % step === 0);
}

function formatDateLabel(isoDate) {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return String(isoDate);
  }
  return parsed.toISOString().slice(0, 10);
}

function toMonthlyPnL(monthlyReturns) {
  if (!monthlyReturns || typeof monthlyReturns !== "object") {
    return [];
  }

  return Object.entries(monthlyReturns).map(([month, pnl]) => ({
    month,
    pnl: Number(pnl),
  }));
}

function mapStrategy1Payload(payload) {
  const strategy = payload?.strategy ?? {};
  const spyMetrics = payload?.metrics?.SPY ?? {};
  const spyCurve = payload?.equity_curves?.SPY ?? {};
  const dates = Array.isArray(spyCurve.dates) ? spyCurve.dates : [];
  const values = Array.isArray(spyCurve.values) ? spyCurve.values : [];

  const equityCurve = samplePoints(
    dates.map((date, index) => ({
      date: formatDateLabel(date),
      value: Number(values[index] ?? 0),
    }))
  );

  const rules = strategy.rules ?? {};
  const entryLong = Array.isArray(rules.entry_long) ? rules.entry_long : [];
  const entryShort = Array.isArray(rules.entry_short) ? rules.entry_short : [];

  return {
    id: strategy.id ?? "strategy-1",
    name: strategy.name ?? "Strategy 1",
    description: strategy.description ?? "",
    thesis: strategy.thesis ?? "",
    entryRules: [
      ...entryLong.map((rule) => `Long: ${rule}`),
      ...entryShort.map((rule) => `Short: ${rule}`),
    ],
    exitRules: [rules.take_profit, rules.runner, rules.hard_exit].filter(Boolean),
    riskRules: [rules.stop_loss, rules.max_trades, rules.bias].filter(Boolean),
    metrics: {
      totalReturn: Number(spyMetrics.total_return_pct ?? 0),
      winRate: Number(spyMetrics.win_rate_pct ?? 0),
      sharpe: Number(spyMetrics.sharpe_ratio ?? 0),
      maxDrawdown: Number(spyMetrics.max_drawdown_pct ?? 0),
      profitFactor: Number(spyMetrics.profit_factor ?? 0),
    },
    bestSymbol: strategy.best_symbol ?? "SPY",
    equityCurve,
    monthlyPnL: toMonthlyPnL(spyMetrics.monthly_returns),
  };
}

export async function getStrategies() {
  const strategyResult = await readJson("strategy1_results.json");
  return [mapStrategy1Payload(strategyResult)];
}

export async function getStrategyById(id) {
  const strategies = await getStrategies();
  return strategies.find((strategy) => strategy.id === id);
}

export async function getPortfolioData() {
  return readJson("portfolio.json");
}
