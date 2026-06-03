export default function AboutPage() {
  return (
    <section className="space-y-8">
      <div className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-8 md:p-10">
        <p className="text-sm uppercase tracking-[0.2em] text-[var(--muted)]">About</p>
        <h1 className="font-heading mt-3 text-4xl text-[var(--text)] md:text-5xl">Jaibhav Chopra</h1>
        <p className="mt-5 max-w-4xl text-sm leading-7 text-[var(--muted)] md:text-base">
          GenZ Invest is my personal research and portfolio engineering project focused on
          trading strategy design, robust backtesting, and process-driven capital allocation.
          I use it as a public record of my framework development across systematic,
          macro-aware, and conviction-led equity workflows.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
          <h2 className="font-heading text-2xl text-[var(--text)]">Research Focus</h2>
          <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
            Strategy development emphasizes thesis clarity, risk budgeting, and historical
            validation under multiple market regimes. The objective is consistency, not
            one-off outperformance.
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
          <h2 className="font-heading text-2xl text-[var(--text)]">Resume Framing</h2>
          <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
            This platform demonstrates analytical rigor, portfolio construction thinking,
            and communication quality for finance, investing, and strategy-oriented roles.
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-[var(--accent)] bg-[var(--card)] p-6">
        <h2 className="font-heading text-2xl text-[var(--accent)]">Disclaimer</h2>
        <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
          All content on this site is for personal research documentation and educational purposes
          only. Nothing here constitutes financial, investment, legal, or tax advice.
        </p>
      </div>
    </section>
  );
}
