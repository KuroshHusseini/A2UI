export default function Card({ title, children }) {
  return (
    <article className="rounded-3xl border border-white/10 bg-white/6 p-5 shadow-lg shadow-slate-950/20 backdrop-blur">
      {title && <h3 className="text-lg font-semibold text-white">{title}</h3>}
      {children && <div className="mt-4 space-y-4">{children}</div>}
    </article>
  );
}
