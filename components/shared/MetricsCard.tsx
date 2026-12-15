import { cn } from "@/lib/utils";

export default function MetricsCard({ label, value, hint, tone = "cyan" }: { label: string; value: string | number; hint?: string; tone?: "cyan" | "indigo" | "emerald" | "violet" }) {
  const color = { cyan: "text-cyan", indigo: "text-indigo", emerald: "text-emerald", violet: "text-violet" }[tone];
  return (
    <div className="glass rounded-xl p-4" role="group" aria-label={label}>
      <p className="text-xs text-muted">{label}</p>
      <p className={cn("mt-1 font-mono text-2xl font-semibold tabular-nums", color)}>{value}</p>
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </div>
  );
}
