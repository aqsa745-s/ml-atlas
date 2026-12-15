"use client";

export interface DatasetOption { id: string; label: string; description?: string }

export default function DatasetPicker({ options, value, onChange, label = "Dataset" }: { options: DatasetOption[]; value: string; onChange: (id: string) => void; label?: string }) {
  const current = options.find((o) => o.id === value);
  return (
    <div>
      <label htmlFor="dataset-picker" className="text-sm">{label}</label>
      <select id="dataset-picker" value={value} onChange={(e) => onChange(e.target.value)} className="mt-1 h-9 w-full rounded-lg border border-line bg-surface px-2 text-sm">
        {options.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
      </select>
      {current?.description && <p className="mt-1 text-xs text-muted">{current.description}</p>}
    </div>
  );
}
