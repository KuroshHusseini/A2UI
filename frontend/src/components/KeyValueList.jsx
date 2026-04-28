export default function KeyValueList({ items = [] }) {
  return (
    <dl className="grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-2xl border border-white/10 bg-slate-950/50 p-4"
        >
          <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
            {item.label}
          </dt>
          <dd className="mt-2 text-sm font-medium text-slate-100">
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
