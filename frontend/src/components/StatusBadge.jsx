const VARIANT_STYLES = {
  success: "bg-emerald-400/15 text-emerald-200 ring-emerald-400/30",
  warning: "bg-amber-400/15 text-amber-200 ring-amber-400/30",
  info: "bg-sky-400/15 text-sky-200 ring-sky-400/30",
  danger: "bg-rose-400/15 text-rose-200 ring-rose-400/30",
  neutral: "bg-slate-400/15 text-slate-200 ring-slate-400/30",
};

export default function StatusBadge({ label, variant = "neutral" }) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] ring-1 ${VARIANT_STYLES[variant] || VARIANT_STYLES.neutral}`}
    >
      {label}
    </span>
  );
}
