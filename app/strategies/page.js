import Link from "next/link";
import { getStrategies } from "@/lib/data";

function StrategyMetric({ label, value }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-widest text-[var(--muted)]">{label}</p>
      <p className="font-mono-num text-lg text-[var(--text)]">{value}</p>
    </div>
  );
}

export default async function StrategiesPage() {
  const strategies = await getStrategies();

  return (
    <section className="space-y-8">
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-[var(--muted)]">Strategy Lab</p>
        <h1 className="font-heading mt-3 text-4xl text-[var(--text)] md:text-5xl">Research Playbooks</h1>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {strategies.map((strategy) => (
          <Link
            key={strategy.id}
            href={`/strategies/${strategy.id}`}
            className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 transition hover:border-[var(--accent)]"
          >
            <h2 className="font-heading text-2xl text-[var(--text)]">{strategy.name}</h2>
            <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{strategy.description}</p>
            <div className="mt-6 grid grid-cols-3 gap-4">
              <StrategyMetric label="Return" value={`${strategy.metrics.totalReturn.toFixed(1)}%`} />
              <StrategyMetric label="Win Rate" value={`${strategy.metrics.winRate.toFixed(1)}%`} />
              <StrategyMetric label="Sharpe" value={strategy.metrics.sharpe.toFixed(2)} />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
