"use client";
import { useMemo, useState } from "react";

export default function TopicPlayground({ slug, title }: { slug: string; title: string }) {
  const [value, setValue] = useState(5);
  const [setting, setSetting] = useState(3);
  const result = useMemo(() => {
    if (slug === "linear-regression") return { label: "Predicted value (illustrative line ŷ = 10x + 20)", value: (10 * value + 20).toFixed(2), note: "This calculator evaluates the displayed line; it is not fitting a new model to uploaded data." };
    if (slug === "logistic-regression") { const z = value - 5; const p = 1 / (1 + Math.exp(-z)); return { label: "Positive-class probability (sigmoid score z = input − 5)", value: `${(p * 100).toFixed(1)}%`, note: `At threshold ${(setting * 10).toFixed(0)}%, predicted class is ${p >= setting / 10 ? "Positive" : "Negative"}.` }; }
    if (slug === "k-means") { const centers = [2, 5, 8]; const distances = centers.map(c => Math.abs(value - c)); const cluster = distances.indexOf(Math.min(...distances)) + 1; return { label: "Nearest illustrative 1D centroid", value: `Cluster ${cluster}`, note: `Distances to centroids [2, 5, 8]: ${distances.map(d=>d.toFixed(1)).join(", ")}. This is a one-dimensional nearest-centroid demonstration, not a full k-means fit.` }; }
    if (slug === "pca") return { label: "Illustrative retained variance", value: `${(value * 10).toFixed(0)}%`, note: `If the first ${value} components collectively explain this amount, the remaining variance is ${(100-value*10).toFixed(0)}%. Actual PCA values must be computed from a dataset.` };
    if (slug === "knn") return { label: "Neighbour count selected", value: `${setting} neighbours`, note: `A larger k usually smooths the decision boundary; the actual class requires a training dataset and distance calculation.` };
    if (slug === "face-detection") return { label: "Illustrative IoU overlap", value: `${(value*10).toFixed(0)}%`, note: `NMS can suppress a lower-scoring box when its IoU with a selected box exceeds the chosen overlap threshold (${(setting*10).toFixed(0)}%).` };
    return { label: "Parameter value", value: `${value}`, note: `Adjust the parameter to explore how this concept changes. The page's worked example and formula above define the mathematical context.` };
  }, [slug, value, setting]);
  return <div className="glass rounded-2xl p-5 sm:p-6">
    <div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-xs font-mono uppercase tracking-widest text-cyan">Live concept explorer</p><h3 className="mt-1 text-lg font-semibold">Experiment with {title}</h3><p className="mt-1 text-sm text-muted">Change a control and the displayed calculation updates immediately.</p></div><span className="rounded-full border border-line px-3 py-1 text-xs text-muted">Client-side calculation</span></div>
    <div className="mt-6 grid gap-6 md:grid-cols-2">
      <div className="space-y-5">
        <label className="block"><span className="mb-2 flex justify-between text-sm"><span>{slug === "logistic-regression" ? "Input score" : slug === "pca" ? "Components retained" : slug === "face-detection" ? "Overlap setting" : "Input value"}</span><strong className="font-mono text-cyan">{value}</strong></span><input aria-label="Input value" className="w-full accent-cyan" type="range" min="0" max="10" step="1" value={value} onChange={e=>setValue(Number(e.target.value))}/><span className="flex justify-between text-xs text-muted"><span>0</span><span>10</span></span></label>
        <label className="block"><span className="mb-2 flex justify-between text-sm"><span>{slug === "logistic-regression" ? "Classification threshold" : "Secondary setting"}</span><strong className="font-mono text-cyan">{setting}</strong></span><input aria-label="Secondary setting" className="w-full accent-violet" type="range" min="1" max="9" step="1" value={setting} onChange={e=>setSetting(Number(e.target.value))}/><span className="flex justify-between text-xs text-muted"><span>1</span><span>9</span></span></label>
        <button className="rounded-lg border border-line px-3 py-2 text-sm hover:border-cyan" onClick={()=>{setValue(5);setSetting(3)}}>Reset controls</button>
      </div>
      <div className="rounded-xl border border-cyan/20 bg-cyan/5 p-5"><p className="text-sm text-muted">{result.label}</p><p className="mt-3 text-3xl font-semibold tracking-tight text-cyan">{result.value}</p><p className="mt-3 text-sm leading-6 text-muted">{result.note}</p></div>
    </div>
  </div>;
}
