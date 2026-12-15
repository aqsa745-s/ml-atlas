"use client";
import { cn } from "@/lib/utils";

export type ParamDef =
  | { type: "slider"; key: string; label: string; min: number; max: number; step: number; format?: (v: number) => string }
  | { type: "select"; key: string; label: string; options: { value: string; label: string }[] }
  | { type: "toggle"; key: string; label: string };

export type ParamValues = Record<string, number | string | boolean>;

export default function ParamPanel({ params, values, onChange, className }: {
  params: ParamDef[]; values: ParamValues; onChange: (key: string, value: number | string | boolean) => void; className?: string;
}) {
  return (
    <form className={cn("glass space-y-4 rounded-xl p-4", className)} onSubmit={(e) => e.preventDefault()} aria-label="Parameters">
      {params.map((p) => {
        const id = `param-${p.key}`;
        if (p.type === "slider") {
          const v = values[p.key] as number;
          return (
            <div key={p.key}>
              <label htmlFor={id} className="flex justify-between text-sm"><span>{p.label}</span><span className="font-mono text-cyan tabular-nums">{p.format ? p.format(v) : v}</span></label>
              <input id={id} type="range" min={p.min} max={p.max} step={p.step} value={v} onChange={(e) => onChange(p.key, Number(e.target.value))} className="mt-1 w-full accent-indigo" />
            </div>
          );
        }
        if (p.type === "select") {
          return (
            <div key={p.key}>
              <label htmlFor={id} className="text-sm">{p.label}</label>
              <select id={id} value={values[p.key] as string} onChange={(e) => onChange(p.key, e.target.value)} className="mt-1 h-9 w-full rounded-lg border border-line bg-surface px-2 text-sm">
                {p.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>
          );
        }
        return (
          <label key={p.key} htmlFor={id} className="flex cursor-pointer items-center justify-between text-sm">
            <span>{p.label}</span>
            <input id={id} type="checkbox" role="switch" checked={values[p.key] as boolean} onChange={(e) => onChange(p.key, e.target.checked)} className="h-4 w-4 accent-indigo" />
          </label>
        );
      })}
    </form>
  );
}
