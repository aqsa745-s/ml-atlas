"use client";
import { COUNTERS } from "@/lib/registry";

export default function Stats() {
  return (
    <section aria-labelledby="stats-h" className="mx-auto max-w-7xl px-4 py-10">
      <h2 id="stats-h" className="text-2xl font-semibold tracking-tight">Inside the learning environment</h2>
      <p className="mt-1 text-sm text-muted">A transparent snapshot of the learning features and interactive workspaces currently represented in the platform.</p>
      <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {COUNTERS.map((c) => (
          <li key={c.key} className="glass rounded-xl p-4">
            <p className="font-mono text-3xl font-semibold tabular-nums text-cyan">{c.built}<span className="text-base text-muted"> / {c.target}</span></p>
            <p className="mt-1 text-sm text-muted">{c.label}</p>
            <div className="mt-2 h-1 overflow-hidden rounded bg-line" aria-hidden="true"><div className="h-full bg-indigo" style={{ width: `${Math.min(100, (c.built / c.target) * 100)}%` }} /></div>
          </li>
        ))}
      </ul>
    </section>
  );
}
