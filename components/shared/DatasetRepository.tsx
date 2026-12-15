"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Activity, ArrowDownToLine, ArrowUpRight, BarChart3, CheckCircle2, Database, FileCode2, FlaskConical, Search, Table2 } from "lucide-react";

type Dataset = {
  id: string; name: string; file: string; rows: number; featureCount: number;
  description: string; source: string; url: string; useCase: string; lesson: string;
  targetNames: Record<string, string>;
};
type LoadedData = { columns: string[]; rows: string[][] };

const datasets: Dataset[] = [
  { id: "iris", name: "Iris", file: "iris.csv", rows: 150, featureCount: 4,
    description: "A compact classification dataset built from sepal and petal measurements. Explore features, class boundaries and model evaluation.",
    source: "UCI Machine Learning Repository", url: "https://archive.ics.uci.edu/dataset/53/iris",
    useCase: "Multi-class classification", lesson: "/topics/knn",
    targetNames: { "0": "Setosa", "1": "Versicolor", "2": "Virginica" } },
  { id: "wine", name: "Wine", file: "wine.csv", rows: 178, featureCount: 13,
    description: "Chemical measurements for wines from three cultivars. Explore scaling, correlated measurements and dimensionality reduction.",
    source: "UCI Machine Learning Repository", url: "https://archive.ics.uci.edu/dataset/109/wine",
    useCase: "Classification + PCA", lesson: "/topics/pca",
    targetNames: { "0": "Cultivar 0", "1": "Cultivar 1", "2": "Cultivar 2" } },
  { id: "breast-cancer-wisconsin", name: "Breast Cancer Wisconsin (Diagnostic)", file: "breast-cancer-wisconsin.csv", rows: 569, featureCount: 30,
    description: "Cell-nucleus measurements for a binary classification exercise. Educational use only—not a diagnostic tool or a basis for clinical decisions.",
    source: "UCI Machine Learning Repository", url: "https://archive.ics.uci.edu/dataset/17/breast+cancer+wisconsin+diagnostic",
    useCase: "Binary classification", lesson: "/topics/logistic-regression",
    targetNames: { "0": "Malignant", "1": "Benign" } },
];

function parseCsv(csv: string): LoadedData {
  const lines = csv.trim().split(/\r?\n/);
  const columns = (lines.shift() || "").split(",").map((value) => value.trim());
  return { columns, rows: lines.filter(Boolean).map((line) => line.split(",").map((value) => value.trim())) };
}

function pythonStarter(dataset: Dataset) {
  return [
    "# ML Atlas | " + dataset.name + " starter experiment",
    "# Download " + dataset.file + " and keep it beside this script.",
    "",
    "import pandas as pd",
    "from sklearn.model_selection import train_test_split",
    "from sklearn.pipeline import make_pipeline",
    "from sklearn.preprocessing import StandardScaler",
    "from sklearn.ensemble import RandomForestClassifier",
    "from sklearn.metrics import accuracy_score, classification_report",
    "",
    "df = pd.read_csv('" + dataset.file + "')",
    "X = df.drop(columns=['target'])",
    "y = df['target']",
    "X_train, X_test, y_train, y_test = train_test_split(",
    "    X, y, test_size=0.2, random_state=42, stratify=y",
    ")",
    "model = make_pipeline(StandardScaler(), RandomForestClassifier(n_estimators=200, random_state=42))",
    "model.fit(X_train, y_train)",
    "predictions = model.predict(X_test)",
    "print('Dataset shape:', df.shape)",
    "print('Accuracy:', round(accuracy_score(y_test, predictions), 4))",
    "print(classification_report(y_test, predictions))",
    "",
  ].join("\n");
}

export default function DatasetRepository() {
  const [selectedId, setSelectedId] = useState("iris");
  const [data, setData] = useState<Record<string, LoadedData>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [tab, setTab] = useState<"overview" | "preview" | "insights">("overview");
  const [feature, setFeature] = useState("");
  const [search, setSearch] = useState("");
  const selected = datasets.find((item) => item.id === selectedId) || datasets[0];
  const current = data[selected.id];

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    fetch("/data/" + selected.file)
      .then((response) => { if (!response.ok) throw new Error("CSV file could not be loaded."); return response.text(); })
      .then((csv) => {
        if (!active) return;
        const parsed = parseCsv(csv);
        setData((previous) => ({ ...previous, [selected.id]: parsed }));
        setFeature(parsed.columns.find((column) => column !== "target") || "");
        setLoading(false);
      })
      .catch((reason: Error) => { if (active) { setError(reason.message || "Unable to load dataset."); setLoading(false); } });
    return () => { active = false; };
  }, [selected.id, selected.file]);

  const numericColumns = useMemo(() => current ? current.columns.filter((column) => column !== "target") : [], [current]);
  const targetCounts = useMemo(() => {
    if (!current) return [];
    const index = current.columns.indexOf("target");
    const counts = new Map<string, number>();
    current.rows.forEach((row) => { const key = row[index] || "Unknown"; counts.set(key, (counts.get(key) || 0) + 1); });
    return Array.from(counts.entries()).sort((a, b) => Number(a[0]) - Number(b[0]));
  }, [current]);
  const stats = useMemo(() => {
    if (!current || !feature) return null;
    const index = current.columns.indexOf(feature);
    const values = current.rows.map((row) => Number(row[index])).filter(Number.isFinite).sort((a, b) => a - b);
    if (!values.length) return null;
    const at = (p: number) => values[Math.floor((values.length - 1) * p)];
    const bins = Array.from({ length: 6 }, () => 0);
    const min = values[0], max = values[values.length - 1];
    values.forEach((value) => { const bin = max === min ? 0 : Math.min(5, Math.floor(((value - min) / (max - min)) * 6)); bins[bin] += 1; });
    return { min, max, median: at(0.5), q1: at(0.25), q3: at(0.75), bins };
  }, [current, feature]);
  const preview = useMemo(() => {
    if (!current) return [];
    const query = search.trim().toLowerCase();
    return current.rows.map((row, index) => ({ row, index })).filter(({ row }) => !query || row.some((cell) => cell.toLowerCase().includes(query))).slice(0, 12);
  }, [current, search]);

  const downloadPython = () => {
    const url = URL.createObjectURL(new Blob([pythonStarter(selected)], { type: "text/x-python;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url; anchor.download = selected.id + "-starter.py"; anchor.click();
    URL.revokeObjectURL(url);
  };

  return <div className="space-y-6">
    <section className="relative overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-[#1b3836] via-[#193331] to-[#142b2a] p-6 sm:p-8">
      <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-[#D9B08C]/10 blur-3xl" />
      <div className="relative grid gap-6 lg:grid-cols-[1.3fr_.7fr] lg:items-end">
        <div>
          <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.22em] text-[#D9B08C]"><Database size={13} /> ML ATLAS / DATA WORKSPACE</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">From raw records to model-ready insight.</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#b1c3bb]">Explore public datasets, inspect their structure, understand class balance and generate a Python starter experiment—without leaving the learning workspace.</p>
          <div className="mt-5 flex flex-wrap gap-2 text-xs">
            <span className="rounded-full border border-[#D9B08C]/30 bg-[#D9B08C]/10 px-3 py-1.5 text-[#f1dfcf]">3 curated datasets</span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[#d1e8e2]">CSV preview</span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[#d1e8e2]">Live profiling</span>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[{ value: "897", label: "Total records" }, { value: "47", label: "Numeric features" }, { value: "3", label: "Dataset sources" }].map((item) => <div key={item.label} className="rounded-2xl border border-white/10 bg-black/10 p-3 sm:p-4"><p className="text-2xl font-semibold text-[#f1efe6] sm:text-3xl">{item.value}</p><p className="mt-1 text-[10px] leading-4 text-[#b1c3bb] sm:text-xs">{item.label}</p></div>)}
        </div>
      </div>
    </section>

    <div className="grid gap-3 md:grid-cols-3">
      {datasets.map((dataset, index) => {
        const active = dataset.id === selectedId;
        return <button key={dataset.id} type="button" onClick={() => { setSelectedId(dataset.id); setSearch(""); setTab("overview"); }} aria-pressed={active}
          className={"rounded-2xl border p-4 text-left transition-all hover:-translate-y-0.5 " + (active ? "border-[#D9B08C]/60 bg-[#D9B08C]/[.09] shadow-[0_12px_35px_-25px_rgba(217,176,140,.6)]" : "border-line bg-surface/55 hover:border-[#D9B08C]/35")}>
          <div className="flex items-center justify-between"><span className="font-mono text-[10px] tracking-[.15em] text-[#D9B08C]">DATASET 0{index + 1}</span>{active && <CheckCircle2 size={16} className="text-[#D9B08C]" />}</div>
          <h3 className="mt-3 text-base font-semibold leading-6">{dataset.name}</h3>
          <p className="mt-2 text-xs text-muted">{dataset.rows.toLocaleString()} rows · {dataset.featureCount} features</p>
          <div className="mt-4 h-1 overflow-hidden rounded-full bg-line"><div className="h-full rounded-full bg-[#D9B08C]" style={{ width: (dataset.featureCount / 30 * 100) + "%" }} /></div>
        </button>;
      })}
    </div>

    <section className="overflow-hidden rounded-2xl border border-line bg-surface/45">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line bg-surface/60 p-5 sm:p-6">
        <div className="min-w-0"><p className="font-mono text-[10px] uppercase tracking-[.18em] text-[#D9B08C]">SELECTED DATASET / {selected.id}</p><h2 className="mt-2 text-xl font-semibold sm:text-2xl">{selected.name}</h2><p className="mt-2 max-w-3xl text-sm leading-6 text-muted">{selected.description}</p></div>
        <a href={"/data/" + selected.file} download className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-line px-3 py-2.5 text-sm font-medium transition hover:border-[#D9B08C]/50 hover:text-[#D9B08C]"><ArrowDownToLine size={15} /> Download CSV</a>
      </div>

      <div className="flex flex-wrap gap-1 border-b border-line px-4 pt-3 sm:px-6" role="tablist" aria-label="Dataset explorer views">
        {([{ id: "overview", label: "Overview", icon: Activity }, { id: "preview", label: "Data preview", icon: Table2 }, { id: "insights", label: "Feature insights", icon: BarChart3 }] as const).map((item) => {
          const Icon = item.icon;
          return <button key={item.id} type="button" role="tab" aria-selected={tab === item.id} onClick={() => setTab(item.id)} className={"inline-flex items-center gap-2 border-b-2 px-3 py-3 text-xs font-medium transition " + (tab === item.id ? "border-[#D9B08C] text-[#D9B08C]" : "border-transparent text-muted hover:text-fg")}><Icon size={14} />{item.label}</button>;
        })}
      </div>

      <div className="p-4 sm:p-6">
        {loading && !current ? <div className="rounded-xl border border-line p-8 text-center text-sm text-muted">Loading dataset and calculating its profile…</div> : error && !current ? <div role="alert" className="rounded-xl border border-red-400/30 bg-red-400/5 p-5 text-sm text-red-200">{error}</div> : current && <>
          {tab === "overview" && <div className="space-y-5">
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {[{ label: "Records", value: current.rows.length.toLocaleString(), note: "observations loaded" }, { label: "Features", value: String(numericColumns.length), note: "numeric input columns" }, { label: "Target classes", value: String(targetCounts.length), note: "distinct label values" }, { label: "Missing cells", value: String(current.rows.reduce((sum, row) => sum + row.filter((cell) => cell === "").length, 0)), note: "blank CSV cells detected" }].map((metric) => <div key={metric.label} className="rounded-xl border border-line bg-bg/35 p-4"><p className="text-xs text-muted">{metric.label}</p><p className="mt-2 text-2xl font-semibold tracking-tight">{metric.value}</p><p className="mt-1 text-[10px] text-muted">{metric.note}</p></div>)}
            </div>
            <div className="grid gap-4 lg:grid-cols-[1.1fr_.9fr]">
              <div className="rounded-xl border border-line p-4 sm:p-5">
                <div className="flex items-center gap-2"><BarChart3 size={16} className="text-[#D9B08C]" /><h3 className="font-semibold">Target distribution</h3></div><p className="mt-1 text-xs text-muted">Class counts calculated directly from the loaded CSV.</p>
                <div className="mt-5 space-y-4">{targetCounts.map(([key, count]) => {
                  const label = selected.targetNames[key] || ("Class " + key);
                  const percentage = count / current.rows.length * 100;
                  return <div key={key}><div className="mb-1.5 flex items-center justify-between gap-3 text-xs"><span>{label}</span><span className="font-mono text-muted">{count} · {percentage.toFixed(1)}%</span></div><div className="h-2 overflow-hidden rounded-full bg-line"><div className="h-full rounded-full bg-gradient-to-r from-[#116466] to-[#D9B08C]" style={{ width: percentage + "%" }} /></div></div>;
                })}</div>
              </div>
              <div className="rounded-xl border border-line p-4 sm:p-5">
                <div className="flex items-center gap-2"><FlaskConical size={16} className="text-[#D9B08C]" /><h3 className="font-semibold">Experiment profile</h3></div>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between gap-3"><dt className="text-muted">Learning task</dt><dd className="text-right font-medium">{selected.useCase}</dd></div>
                  <div className="flex justify-between gap-3"><dt className="text-muted">Target column</dt><dd className="font-mono text-xs">target</dd></div>
                  <div className="flex justify-between gap-3"><dt className="text-muted">Feature columns</dt><dd>{numericColumns.length}</dd></div>
                  <div className="flex justify-between gap-3"><dt className="text-muted">CSV file</dt><dd className="max-w-[55%] truncate font-mono text-xs">{selected.file}</dd></div>
                </dl>
                <Link href={selected.lesson} className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#D9B08C] hover:underline">Open related learning module <ArrowUpRight size={14} /></Link>
              </div>
            </div>
          </div>}

          {tab === "preview" && <div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><div><h3 className="font-semibold">Inspect raw observations</h3><p className="mt-1 text-xs text-muted">Showing up to 12 matching records from the actual CSV.</p></div>
              <label className="relative block w-full sm:w-64"><Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search values…" className="h-9 w-full rounded-lg border border-line bg-bg/60 pl-9 pr-3 text-xs outline-none focus:border-[#D9B08C]" /></label>
            </div>
            <div className="overflow-x-auto rounded-xl border border-line"><table className="w-full min-w-[680px] border-collapse text-left text-xs"><thead className="bg-surface/80"><tr><th className="sticky left-0 bg-surface px-3 py-3 font-mono text-muted">#</th>{current.columns.slice(0, 6).map((column) => <th key={column} className="whitespace-nowrap px-3 py-3 font-medium text-muted">{column}</th>)}</tr></thead><tbody>{preview.map(({ row, index }) => <tr key={index} className="border-t border-line/70 hover:bg-white/[.025]"><td className="sticky left-0 bg-bg px-3 py-2 font-mono text-muted">{index + 1}</td>{current.columns.slice(0, 6).map((column) => <td key={column} className="whitespace-nowrap px-3 py-2 font-mono">{row[current.columns.indexOf(column)]}</td>)}</tr>)}</tbody></table></div>
            <p className="mt-3 text-[11px] text-muted">Preview displays the first six columns for readability. Download the complete CSV to inspect every feature.</p>
          </div>}

          {tab === "insights" && <div className="grid gap-4 lg:grid-cols-[.8fr_1.2fr]">
            <div className="rounded-xl border border-line p-4"><h3 className="font-semibold">Choose a numeric feature</h3><p className="mt-1 text-xs text-muted">Summary and distribution update from the selected column.</p>
              <select value={feature} onChange={(event) => setFeature(event.target.value)} className="mt-4 h-10 w-full rounded-lg border border-line bg-bg px-3 text-sm outline-none focus:border-[#D9B08C]">{numericColumns.map((column) => <option key={column} value={column}>{column}</option>)}</select>
              {stats && <div className="mt-5 grid grid-cols-2 gap-3">{[{ label: "Minimum", value: stats.min.toFixed(3) }, { label: "Maximum", value: stats.max.toFixed(3) }, { label: "Median", value: stats.median.toFixed(3) }, { label: "Q1 – Q3", value: stats.q1.toFixed(2) + " – " + stats.q3.toFixed(2) }].map((item) => <div key={item.label} className="rounded-lg bg-bg/55 p-3"><p className="text-[10px] text-muted">{item.label}</p><p className="mt-1 break-words font-mono text-sm">{item.value}</p></div>)}</div>}
            </div>
            <div className="rounded-xl border border-line p-4 sm:p-5"><div className="flex items-center gap-2"><Activity size={16} className="text-[#D9B08C]" /><h3 className="font-semibold">Value distribution</h3></div><p className="mt-1 text-xs text-muted">Six equal-width bins across the observed feature range.</p>
              {stats && <div className="mt-7 flex h-40 items-end gap-2 border-b border-line pb-2">{stats.bins.map((count, index) => {
                const maxCount = Math.max(1, ...stats.bins);
                return <div key={index} className="flex h-full flex-1 flex-col items-center justify-end gap-2"><span className="font-mono text-[10px] text-muted">{count}</span><div className="w-full rounded-t-md bg-gradient-to-t from-[#116466] to-[#D9B08C] transition-all" style={{ height: Math.max(2, count / maxCount * 100) + "%" }} /><span className="text-[10px] text-muted">{index + 1}</span></div>;
              })}</div>}
              <div className="mt-3 flex justify-between text-[10px] text-muted"><span>{stats?.min.toFixed(2)} · lower</span><span>{stats?.max.toFixed(2)} · higher</span></div>
              <p className="mt-4 rounded-lg bg-[#D9B08C]/[.07] p-3 text-xs leading-5 text-muted">Use this view to inspect spread before modelling. It is a univariate summary; it does not show correlations or imply causation.</p>
            </div>
          </div>}
        </>}
      </div>
    </section>

    <section className="grid gap-4 lg:grid-cols-2">
      <div className="rounded-2xl border border-[#D9B08C]/25 bg-[#D9B08C]/[.06] p-5 sm:p-6"><div className="flex items-center gap-2 text-[#D9B08C]"><FileCode2 size={17} /><p className="font-mono text-[10px] uppercase tracking-[.18em]">TAKE IT INTO PYTHON</p></div><h3 className="mt-3 text-lg font-semibold">Generate a ready-to-edit starter script</h3><p className="mt-2 text-sm leading-6 text-muted">A scikit-learn workflow configured for {selected.name}: train/test split, model pipeline and classification report. Download the CSV beside the script before running it.</p><button type="button" onClick={downloadPython} className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#D9B08C] px-4 py-2.5 text-sm font-semibold text-[#142B2A] transition hover:bg-[#FFCB9A]"><ArrowDownToLine size={15} /> Download Python starter</button></div>
      <div className="rounded-2xl border border-line bg-surface/45 p-5 sm:p-6"><div className="flex items-center gap-2 text-[#D9B08C]"><FlaskConical size={17} /><p className="font-mono text-[10px] uppercase tracking-[.18em]">NEXT LEARNING STEP</p></div><h3 className="mt-3 text-lg font-semibold">Connect data to an ML concept</h3><p className="mt-2 text-sm leading-6 text-muted">Continue with a focused module that explains a suitable method, its assumptions and how to interpret model output.</p><Link href={selected.lesson} className="mt-4 inline-flex items-center gap-2 rounded-xl border border-line px-4 py-2.5 text-sm font-medium transition hover:border-[#D9B08C]/50 hover:text-[#D9B08C]">Open related module <ArrowUpRight size={15} /></Link></div>
    </section>

    <div className="rounded-xl border border-line/80 px-4 py-4 text-xs leading-6 text-muted"><p><strong className="text-fg">Provenance and responsible use.</strong> These are compact educational CSV copies attributed to the UCI Machine Learning Repository. Visit each original record for citation, licence and reuse conditions before redistribution. The Breast Cancer Wisconsin dataset is for learning only and must not be used for diagnosis or clinical decisions. Dataset-level statistics are computed in the browser from the CSV served by this site.</p><div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">{datasets.map((dataset) => <a key={dataset.id} href={dataset.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[#D9B08C] hover:underline">{dataset.name.split(" ")[0]} source <ArrowUpRight size={11} /></a>)}</div></div>
  </div>;
}
