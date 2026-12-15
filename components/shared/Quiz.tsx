"use client";
import { useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";

export type Question =
  | { id: string; type: "mcq"; prompt: string; options: string[]; answer: number; explanation: string }
  | { id: string; type: "tf"; prompt: string; answer: boolean; explanation: string }
  | { id: string; type: "numeric"; prompt: string; answer: number; tolerance: number; explanation: string };

type Resp = number | boolean | string | undefined;

function isCorrect(q: Question, r: Resp) {
  if (r === undefined || r === "") return false;
  if (q.type === "numeric") { const v = Number(r); return Number.isFinite(v) && Math.abs(v - q.answer) <= q.tolerance; }
  return r === q.answer;
}

export default function Quiz({ questions, title = "Check your understanding" }: { questions: Question[]; title?: string }) {
  const [resp, setResp] = useState<Record<string, Resp>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const score = questions.filter((q) => checked[q.id] && isCorrect(q, resp[q.id])).length;
  const reset = () => { setResp({}); setChecked({}); };
  return (
    <section aria-labelledby="quiz-title" className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 id="quiz-title" className="text-lg font-semibold">{title}</h3>
        <button onClick={reset} className="text-sm text-muted hover:text-fg">Retry</button>
      </div>
      {questions.map((q, qi) => (
        <fieldset key={q.id} className="glass rounded-xl p-4">
          <legend className="px-1 text-sm font-medium">{qi + 1}. {q.prompt}</legend>
          <div className="mt-2 space-y-1.5 text-sm">
            {q.type === "mcq" && q.options.map((o, i) => (
              <label key={i} className="flex cursor-pointer items-center gap-2"><input type="radio" name={q.id} checked={resp[q.id] === i} onChange={() => setResp({ ...resp, [q.id]: i })} className="accent-indigo" />{o}</label>
            ))}
            {q.type === "tf" && [true, false].map((v) => (
              <label key={String(v)} className="flex cursor-pointer items-center gap-2"><input type="radio" name={q.id} checked={resp[q.id] === v} onChange={() => setResp({ ...resp, [q.id]: v })} className="accent-indigo" />{v ? "True" : "False"}</label>
            ))}
            {q.type === "numeric" && (
              <input inputMode="decimal" aria-label="Your answer" value={(resp[q.id] as string) ?? ""} onChange={(e) => setResp({ ...resp, [q.id]: e.target.value })} className="h-9 w-40 rounded-lg border border-line bg-surface px-2 font-mono" placeholder={`± ${q.tolerance}`} />
            )}
          </div>
          <button onClick={() => setChecked({ ...checked, [q.id]: true })} disabled={resp[q.id] === undefined || resp[q.id] === ""} className="mt-3 rounded-lg border border-line px-3 py-1 text-sm hover:bg-fg/5 disabled:opacity-40">Check</button>
          {checked[q.id] && (
            <p role="status" className={`mt-3 flex gap-2 text-sm ${isCorrect(q, resp[q.id]) ? "text-emerald" : "text-violet"}`}>
              {isCorrect(q, resp[q.id]) ? <CheckCircle2 size={17} className="shrink-0" /> : <XCircle size={17} className="shrink-0" />}
              <span><strong>{isCorrect(q, resp[q.id]) ? "Correct. " : "Not quite. "}</strong><span className="text-fg/85">{q.explanation}</span></span>
            </p>
          )}
        </fieldset>
      ))}
      <p className="font-mono text-sm text-muted" aria-live="polite">Score: {score} / {questions.length}</p>
    </section>
  );
}
