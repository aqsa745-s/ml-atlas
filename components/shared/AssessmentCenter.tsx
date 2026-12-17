"use client";
import { useMemo, useState } from "react";
import { CONTENT } from "@/lib/topic-content";
import { TOPICS } from "@/lib/topics";

export default function AssessmentCenter() {
  const questions = useMemo(() => TOPICS.flatMap(t => (CONTENT[t.slug]?.quiz ?? []).map((item, i) => ({...item, topic:t.title, id:`${t.slug}-${i}`}))), []);
  const [answers, setAnswers] = useState<Record<string,number>>({});
  const [submitted, setSubmitted] = useState(false);
  const score = questions.filter(q => answers[q.id] === q.answer).length;
  return <div className="space-y-5">
    <div className="glass rounded-xl p-5"><div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-sm text-muted">Question bank generated from all 19 topic pages</p><p className="mt-1 text-2xl font-semibold text-cyan">{questions.length} questions</p></div><div className="text-sm text-muted">Answered: {Object.keys(answers).length}/{questions.length}</div></div><div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-cyan" style={{width:`${Object.keys(answers).length/questions.length*100}%`}}/></div></div>
    {TOPICS.map(topic => <section key={topic.slug} className="space-y-3"><h2 className="text-lg font-semibold">Topic {topic.n}: {topic.title}</h2>{(CONTENT[topic.slug]?.quiz ?? []).map((q,i)=><article key={`${topic.slug}-${i}`} className="glass rounded-xl p-5"><p className="font-medium">{i+1}. {q.q}</p><div className="mt-3 grid gap-2">{q.options.map((option,j)=><label key={j} className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 text-sm ${answers[`${topic.slug}-${i}`]===j?'border-cyan bg-cyan/10':'border-line hover:border-white/30'}`}><input type="radio" name={`${topic.slug}-${i}`} checked={answers[`${topic.slug}-${i}`]===j} disabled={submitted} onChange={()=>setAnswers(a=>({...a,[`${topic.slug}-${i}`]:j}))}/>{option}</label>)}</div>{submitted&&<p className={`mt-3 text-sm ${answers[`${topic.slug}-${i}`]===q.answer?'text-[#E9A6C9]':'text-[#C5E3E2]'}`}>{answers[`${topic.slug}-${i}`]===q.answer?'Correct.':'Not quite.'} {q.explain}</p>}</article>)}</section>)}
    <div className="sticky bottom-4 glass flex flex-wrap items-center justify-between gap-3 rounded-xl p-4 shadow-xl"><span className="text-sm">{submitted?`Your score: ${score}/${questions.length} (${Math.round(score/questions.length*100)}%)`:'Choose answers, then submit to see your result.'}</span><div className="flex gap-2"><button className="rounded-lg border border-line px-4 py-2 text-sm" onClick={()=>{setAnswers({});setSubmitted(false)}}>Reset</button><button className="rounded-lg bg-cyan px-4 py-2 text-sm font-semibold text-slate-950" onClick={()=>setSubmitted(true)} disabled={Object.keys(answers).length===0}>Submit assessment</button></div></div>
  </div>;
}
