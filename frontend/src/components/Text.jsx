export default function Text({ value, children }) {
  return (
    <p className="text-sm leading-6 text-slate-200">{value || children}</p>
  );
}
