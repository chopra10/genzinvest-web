import PortfolioVsBenchmarkChart from "@/components/charts/PortfolioVsBenchmarkChart";
import { getPortfolioData } from "@/lib/data";

const BASKETS = ["Growth Compounders", "Quality Value", "Macro Plays"];

function formatPercent(value) {
  return `${value >= 0 ? "+" : ""}${value.toFixed(2)}%`;
}

export default async function PortfolioPage() {
  const portfolioData = await getPortfolioData();

  return (
    <section className="space-y-8">
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-[var(--muted)]">Portfolio</p>
        <h1 className="font-heading mt-3 text-4xl text-[var(--text)] md:text-5xl">My Stock Baskets</h1>
      </div>

      <div className="flex flex-wrap gap-3">
        {BASKETS.map((basket) => (
          <span
            key={basket}
            className="rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-xs uppercase tracking-widest text-[var(--accent)]"
          >
            {basket}
          </span>
        ))}
      </div>

      <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
        <h2 className="font-heading text-2xl text-[var(--text)]">Portfolio vs Benchmark</h2>
        <div className="mt-4">
          <PortfolioVsBenchmarkChart data={portfolioData.benchmarkSeries} />
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-[var(--border)] bg-[var(--card)]">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-[var(--border)] text-xs uppercase tracking-widest text-[var(--muted)]">
            <tr>
              <th className="px-4 py-3">Ticker</th>
              <th className="px-4 py-3">Company</th>
              <th className="px-4 py-3">Basket</th>
              <th className="px-4 py-3">Thesis</th>
              <th className="px-4 py-3">Weight</th>
              <th className="px-4 py-3">Entry</th>
              <th className="px-4 py-3">Current</th>
              <th className="px-4 py-3">Return</th>
            </tr>
          </thead>
          <tbody>
            {portfolioData.positions.map((position) => {
              const ret = ((position.currentPrice - position.entryPrice) / position.entryPrice) * 100;
              return (
                <tr key={position.ticker} className="border-b border-[var(--border)] align-top last:border-0">
                  <td className="px-4 py-3 font-mono-num text-[var(--accent)]">{position.ticker}</td>
                  <td className="px-4 py-3">{position.company}</td>
                  <td className="px-4 py-3 text-[var(--muted)]">{position.basket}</td>
                  <td className="min-w-[280px] px-4 py-3 text-[var(--muted)]">{position.thesis}</td>
                  <td className="px-4 py-3 font-mono-num">{position.weight.toFixed(1)}%</td>
                  <td className="px-4 py-3 font-mono-num">${position.entryPrice.toFixed(2)}</td>
                  <td className="px-4 py-3 font-mono-num">${position.currentPrice.toFixed(2)}</td>
                  <td className={`px-4 py-3 font-mono-num ${ret >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
                    {formatPercent(ret)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
