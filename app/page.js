import Link from "next/link";
import EquityLineChart from "@/components/charts/EquityLineChart";
import StatCard from "@/components/StatCard";
import { getStrategies } from "@/lib/data";

export default async function Home() {
  const strategies = await getStrategies();
  const overviewCurve = strategies[0]?.equityCurve ?? [];

  return (
    <section className="space-y-8">
      <div className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-8 md:p-10">
        <p className="text-sm uppercase tracking-[0.2em] text-[var(--muted)]">
          Trading Strategy Research
        </p>
        <h1 className="font-heading pt-4 text-4xl leading-tight text-[var(--text)] md:text-6xl">
          Where conviction meets discipline
        </h1>
        <p className="mt-4 max-w-3xl text-sm text-[var(--muted)] md:text-base">
          A personal quantitative and discretionary strategy lab focused on repeatable risk-adjusted
          performance, robust process design, and transparent backtesting.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Return" value="+48.2%" subText="Since inception" />
        <StatCard title="Sharpe Ratio" value="1.41" subText="3Y rolling" />
        <StatCard title="Win Rate" value="57.4%" subText="All closed trades" />
        <StatCard title="Active Positions" value="12" subText="Across 3 baskets" />
      </div>

      <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-heading text-2xl text-[var(--text)]">Overview Equity Curve</h2>
          <span className="font-mono-num text-sm text-[var(--accent)]">Base 100</span>
        </div>
        <EquityLineChart data={overviewCurve} />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Link
          href="/strategies"
          className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 transition hover:border-[var(--accent)]"
        >
          <p className="font-heading text-xl">Strategy Lab</p>
          <p className="mt-2 text-sm text-[var(--muted)]">Explore all systematic and tactical playbooks.</p>
        </Link>
        <Link
          href="/portfolio"
          className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 transition hover:border-[var(--accent)]"
        >
          <p className="font-heading text-xl">Portfolio</p>
          <p className="mt-2 text-sm text-[var(--muted)]">Review baskets, weightings, and benchmark tracking.</p>
        </Link>
        <Link
          href="/about"
          className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 transition hover:border-[var(--accent)]"
        >
          <p className="font-heading text-xl">About</p>
          <p className="mt-2 text-sm text-[var(--muted)]">Background, research philosophy, and disclaimer.</p>
        </Link>
      </div>
    </section>
  );
}
