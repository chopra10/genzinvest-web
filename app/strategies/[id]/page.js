import Link from "next/link";
import { notFound } from "next/navigation";
import EquityLineChart from "@/components/charts/EquityLineChart";
import MonthlyPnLBarChart from "@/components/charts/MonthlyPnLBarChart";
import { getStrategyById, getStrategies } from "@/lib/data";

export async function generateStaticParams() {
  const strategies = await getStrategies();
  return strategies.map((strategy) => ({ id: strategy.id }));
}

function RuleList({ title, items }) {
  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5">
      <h3 className="font-heading text-xl text-[var(--text)]">{title}</h3>
      <ul className="mt-4 space-y-2 text-sm text-[var(--muted)]">
        {items.map((item) => (
          <li key={item} className="leading-6">
            - {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function MetricTile({ label, value }) {
  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4">
      <p className="text-xs uppercase tracking-widest text-[var(--muted)]">{label}</p>
      <p className="font-mono-num mt-2 text-xl text-[var(--text)]">{value}</p>
    </div>
  );
}

export default async function StrategyDetailPage({ params }) {
  const resolvedParams = await params;
  const strategy = await getStrategyById(resolvedParams.id);

  if (!strategy) {
    notFound();
  }

  return (
    <section className="space-y-8">
      <div className="flex flex-col gap-3">
        <Link href="/strategies" className="text-sm text-[var(--accent)]">
          Back to Strategy Lab
        </Link>
        <h1 className="font-heading text-4xl text-[var(--text)] md:text-5xl">{strategy.name}</h1>
        <p className="max-w-4xl text-sm leading-7 text-[var(--muted)] md:text-base">{strategy.thesis}</p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <RuleList title="Entry Rules" items={strategy.entryRules} />
        <RuleList title="Exit Rules" items={strategy.exitRules} />
        <RuleList title="Risk Management" items={strategy.riskRules} />
      </div>

      <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
        <h2 className="font-heading text-2xl text-[var(--text)]">Equity Curve</h2>
        <div className="mt-4">
          <EquityLineChart data={strategy.equityCurve} />
        </div>
      </div>

      <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
        <h2 className="font-heading text-2xl text-[var(--text)]">Monthly P&L</h2>
        <div className="mt-4">
          <MonthlyPnLBarChart data={strategy.monthlyPnL} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
        <MetricTile label="Total Return" value={`${strategy.metrics.totalReturn.toFixed(1)}%`} />
        <MetricTile label="Win Rate" value={`${strategy.metrics.winRate.toFixed(1)}%`} />
        <MetricTile label="Max Drawdown" value={`${strategy.metrics.maxDrawdown.toFixed(1)}%`} />
        <MetricTile label="Profit Factor" value={strategy.metrics.profitFactor.toFixed(2)} />
        <MetricTile label="Sharpe" value={strategy.metrics.sharpe.toFixed(2)} />
      </div>

      <div className="rounded-2xl border border-[var(--accent)] bg-[var(--card)] p-6">
        <p className="text-xs uppercase tracking-widest text-[var(--muted)]">Best Performing Symbol</p>
        <p className="font-mono-num mt-2 text-3xl text-[var(--accent)]">{strategy.bestSymbol}</p>
      </div>
    </section>
  );
}
