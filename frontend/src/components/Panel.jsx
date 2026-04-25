export function Panel({ title, children, actions }) {
  return (
    <section className="min-w-0 overflow-hidden rounded-md border border-slate-200 bg-white/92 p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900/92">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="min-w-0 text-base font-bold">{title}</h2>
        {actions}
      </div>
      {children}
    </section>
  );
}

export function Metric({ label, value, accent = false }) {
  return (
    <div className={`min-w-0 rounded-md border p-3 ${accent ? "border-mint bg-mint/10" : "border-slate-200 dark:border-slate-700"}`}>
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">{label}</p>
      <p className="mt-1 break-words text-xl font-bold">{value}</p>
    </div>
  );
}
