import { useState } from "react";

import A2UIRenderer from "./components/A2UIRenderer";

const EXAMPLES = [
  "Check database for JIRA-123",
  "Check status of payment-service",
  "Find user Kurosh",
];

export default function App() {
  const [query, setQuery] = useState(EXAMPLES[0]);
  const [loading, setLoading] = useState(false);
  const [node, setNode] = useState(null);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/query", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query }),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const data = await response.json();
      setNode(data);
    } catch (err) {
      setNode(null);
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8">
        <section className="overflow-hidden rounded-4xl border border-white/10 bg-white/6 px-6 py-8 shadow-2xl shadow-cyan-950/30 backdrop-blur-xl sm:px-8">
          <div className="max-w-2xl space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-300">
              A2UI POC
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Query a dummy backend and render the response as UI.
            </h1>
            <p className="text-base leading-7 text-slate-300">
              Type a query, let FastAPI call the FastMCP tool, and render the
              declarative JSON response directly in React.
            </p>
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-[360px_minmax(0,1fr)]">
          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-[1.75rem] border border-white/10 bg-slate-900/80 p-6 shadow-xl shadow-black/20 backdrop-blur"
          >
            <label className="block space-y-2">
              <span className="text-sm font-medium text-slate-200">Query</span>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                placeholder="Try: Check database for JIRA-123"
              />
            </label>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center rounded-2xl bg-cyan-400 px-4 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Searching…" : "Submit query"}
            </button>

            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
                Example queries
              </p>
              <div className="flex flex-col gap-2">
                {EXAMPLES.map((example) => (
                  <button
                    key={example}
                    type="button"
                    onClick={() => setQuery(example)}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left text-sm text-slate-200 transition hover:border-cyan-300/40 hover:bg-cyan-300/10"
                  >
                    {example}
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <p className="rounded-2xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
                {error}
              </p>
            )}
          </form>

          <section className="rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-6 shadow-xl shadow-black/20 backdrop-blur">
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-white">
                  Rendered UI
                </h2>
                <p className="text-sm text-slate-400">
                  The backend returns a declarative node tree that the renderer
                  resolves recursively.
                </p>
              </div>
            </div>

            {node ? (
              <A2UIRenderer node={node} />
            ) : (
              <div className="rounded-3xl border border-dashed border-white/10 bg-slate-950/60 p-8 text-sm text-slate-400">
                Submit one of the demo queries to see a rendered card here.
              </div>
            )}
          </section>
        </section>
      </div>
    </main>
  );
}
