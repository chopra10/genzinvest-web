export default function StatCard({ title, value, subText }) {
  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5">
      <p className="text-xs uppercase tracking-widest text-[var(--muted)]">{title}</p>
      <p className="mt-2 font-mono-num text-2xl text-[var(--text)]">{value}</p>
      {subText ? <p className="mt-1 text-xs text-[var(--accent)]">{subText}</p> : null}
    </div>
  );
}
