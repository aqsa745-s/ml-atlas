import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import TopicNav from "@/components/layout/TopicNav";
import AlgorithmPage, { type PageSection } from "@/components/shared/AlgorithmPage";
import CodeBlock from "@/components/shared/CodeBlock";
import ConceptExplorer from "@/components/shared/ConceptExplorer";
import Algorithm3D from "@/components/shared/Algorithm3D";
import AlgorithmWorkbench from "@/components/shared/AlgorithmWorkbench";
import Algorithm2D from "@/components/shared/Algorithm2D";
import LiveCalculationLab from "@/components/shared/LiveCalculationLab";
import WhatIfLab from "@/components/shared/WhatIfLab";
import ArtifactGallery from "@/components/shared/ArtifactGallery";
import ExecutionSteps from "@/components/shared/ExecutionSteps";
import { GROUP_LABEL, TOPICS, topicBySlug } from "@/lib/topics";
import { CONTENT } from "@/lib/topic-content";
import { DEEP_DIVE } from "@/lib/deep-dive";

export const dynamicParams = false;
export function generateStaticParams() { return TOPICS.map((t) => ({ slug: t.slug })); }
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const t = topicBySlug(params.slug);
  return t ? { title: t.title, description: t.summary } : {};
}

export default function TopicPage({ params }: { params: { slug: string } }) {
  const t = topicBySlug(params.slug);
  const c = CONTENT[params.slug];
  const d = DEEP_DIVE[params.slug];
  if (!t || !c || !d) notFound();

  const sections: PageSection[] = [
    { id:"what-why-how", title:"Overview", body:<div className="space-y-5">
      <div className="rounded-2xl border border-line bg-surface/60 p-5"><p className="text-sm leading-7 text-muted">{c.overview}</p></div>
      <div className="grid gap-3 md:grid-cols-2"><article className="rounded-xl border border-line p-4"><p className="font-mono text-[10px] uppercase tracking-wider text-cyan">WHY</p><p className="mt-2 text-sm leading-6 text-muted">{c.why}</p></article><article className="rounded-xl border border-line p-4"><p className="font-mono text-[10px] uppercase tracking-wider text-violet">WHEN</p><p className="mt-2 text-sm leading-6 text-muted">{c.when}</p></article><article className="rounded-xl border border-line p-4"><p className="font-mono text-[10px] uppercase tracking-wider text-[#D25B70]">WHERE</p><p className="mt-2 text-sm leading-6 text-muted">{c.applications.join(" · ")}</p></article><article className="rounded-xl border border-line p-4"><p className="font-mono text-[10px] uppercase tracking-wider text-[#D25B70]">HOW</p><p className="mt-2 text-sm leading-6 text-muted">{c.steps.join(" → ")}</p></article></div>
      <div className="rounded-xl border border-line p-5"><h3 className="font-semibold">A small worked example</h3><p className="mt-2 text-sm leading-7 text-muted">{c.example}</p><p className="mt-3 text-xs text-muted">Worked values are for mathematical learning. The industry case study appears in its own section and is labelled according to its data provenance.</p></div>
    </div> },
    { id:"how-it-works", title:"How it works", body:<div className="space-y-4"><div className="rounded-2xl border border-line bg-surface/60 p-5"><p className="text-sm leading-7 text-muted">{c.steps.join(" → ")}</p></div><div className="rounded-xl border border-line p-5"><h3 className="font-semibold">Step-by-step process</h3><p className="mt-2 text-sm leading-7 text-muted">{d.execution.map((step,i)=>`${i+1}. ${step}`).join("  •  ")}</p></div></div> },
    { id:"math", title:"Mathematical Formulation", body:<div className="space-y-4">
      <div className="rounded-2xl border border-cyan/25 bg-cyan/5 p-5"><p className="font-mono text-[10px] uppercase tracking-[.2em] text-cyan">Core mathematical expression</p><p className="mt-3 overflow-x-auto font-mono text-sm leading-8 text-fg">{c.formula}</p><div className="mt-4 border-t border-cyan/15 pt-4"><h3 className="font-semibold">Notation and variables</h3><p className="mt-2 text-sm leading-7 text-muted">{c.symbols}</p></div></div>
      {d.mathDetail.map((item,i)=><div key={i} className="rounded-xl border border-line p-4"><p className="mb-2 font-mono text-xs text-cyan">MATHEMATICAL NOTE {String(i+1).padStart(2,"0")}</p><p className="text-sm leading-7 text-muted">{item}</p></div>)}
      <div className="rounded-xl border border-line p-5"><h3 className="font-semibold">Model assumptions</h3><ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted">{d.assumptions.map(x=><li key={x}>{x}</li>)}</ul></div>
    </div> },
    { id:"execution", title:"Algorithm Execution Steps", body:<ExecutionSteps steps={d.execution} title={t.title}/> },
    { id:"concept", title:"Interactive Concept Explorer", body:<ConceptExplorer slug={t.slug} title={t.title} concept={d.concept}/> },
    { id:"viz-2d", title:"2D Visualization", body:<Algorithm2D slug={t.slug} title={t.title}/> },
    { id:"viz-3d", title:"3D Visualization", body:<Algorithm3D slug={t.slug} title={t.title}/> },
    { id:"interactive-lab", title:"Interactive Algorithm Lab", body:<AlgorithmWorkbench slug={t.slug} title={t.title}/> },
    { id:"artifacts", title:"Digital Artifacts", body:t.slug==="random-forests"?<div className="space-y-3">
      <p className="max-w-3xl text-sm leading-7 text-muted">Five real-world, customer-oriented product concepts where Random Forest can support business decisions. These are product concepts, not claims of existing deployments or verified customers.</p>
      {[
        {name:"Inventory Risk Intelligence",detail:"For retailers — identify potential stock shortages and overstock using product, sales and inventory data."},
        {name:"Credit Risk Assessment",detail:"For financial institutions — assess loan-applicant default risk from permitted applicant and repayment data, with human review."},
        {name:"Predictive Maintenance",detail:"For factories — estimate machine-failure risk from sensor and maintenance-history data to help plan inspections."},
        {name:"Customer Churn Intelligence",detail:"For companies — predict which customers may leave and help teams prioritize retention outreach."},
        {name:"Fraud Detection Platform",detail:"For financial businesses — flag suspicious transactions for investigation using transaction patterns and verified labels."}
      ].map((item,i)=><article key={item.name} className="rounded-xl border border-line bg-surface/55 p-5">
        <p className="font-mono text-[10px] uppercase tracking-wider text-cyan">DIGITAL PRODUCT 0{i+1}</p>
        <h3 className="mt-2 text-base font-semibold">{item.name}</h3>
        <p className="mt-2 text-sm leading-6 text-muted">{item.detail}</p>
      </article>)}
    </div>:<ArtifactGallery artifacts={d.artifacts} topicTitle={t.title}/>  },
    { id:"simulation", title:"Simulation & Live Calculation", body:<LiveCalculationLab slug={t.slug} title={t.title}/> },
    { id:"what-if", title:"What-if Analysis", body:<WhatIfLab slug={t.slug} title={t.title} scenario={d.whatIf}/> },
    { id:"python", title:"Python Implementation", body:<div className="space-y-4"><div className="rounded-xl border border-line p-4"><p className="text-sm leading-6 text-muted">The following implementation uses Python and scikit-learn. Check the comments for the input schema, training step and output. Replace sample data with a documented dataset before using the model for a real task.</p></div><CodeBlock code={c.python} language="python"/><div className="rounded-xl border border-[#D25B70]/20 bg-[#D25B70]/5 p-4"><p className="text-xs font-semibold uppercase tracking-wider text-[#D25B70]">Implementation check</p><p className="mt-2 text-sm leading-6 text-muted">For a real experiment, define X and y from the selected dataset, split before fitting preprocessing, set a reproducible random seed where relevant and evaluate on unseen records. Do not report a result from code that has not been run.</p></div></div> },
    { id:"evaluation", title:"Evaluation & Interpretation", body:<div className="space-y-4"><div className="rounded-xl border border-line p-5"><h3 className="font-semibold">Evaluation protocol</h3><ul className="mt-3 space-y-3">{d.evaluation.map((x,i)=><li key={i} className="flex gap-3 text-sm leading-6 text-muted"><span className="font-mono text-cyan">0{i+1}</span><span>{x}</span></li>)}</ul></div><div className="grid gap-3 sm:grid-cols-3">{[{n:"Fit",d:"Use training data only."},{n:"Validate",d:"Select parameters and thresholds."},{n:"Test",d:"Estimate final generalization once."}].map(x=><div key={x.n} className="rounded-xl border border-line p-4"><p className="font-semibold">{x.n}</p><p className="mt-1 text-xs leading-5 text-muted">{x.d}</p></div>)}</div></div> },
    { id:"real-world", title:"Real-world Applications & Problem Solution", body:<div className="space-y-4">
      <div className="rounded-2xl border border-[#D25B70]/25 bg-[#D25B70]/5 p-5"><p className="font-mono text-[10px] uppercase tracking-[.2em] text-[#D25B70]">Applied case · {d.caseStudy.sector}</p><h3 className="mt-2 text-xl font-semibold">{d.caseStudy.title}</h3><p className="mt-3 text-sm leading-7 text-muted">{d.caseStudy.problem}</p></div>
      <div className="grid gap-4 md:grid-cols-2"><div className="rounded-xl border border-line p-5"><h4 className="font-semibold">1. Required data</h4><ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted">{d.caseStudy.data.map(x=><li key={x}>{x}</li>)}</ul></div><div className="rounded-xl border border-line p-5"><h4 className="font-semibold">2. Proposed solution design</h4><ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-6 text-muted">{d.caseStudy.solution.map(x=><li key={x}>{x}</li>)}</ol></div></div>
      <div className="grid gap-3 md:grid-cols-2"><div className="rounded-xl border border-line p-4"><p className="text-xs uppercase tracking-wider text-cyan">Expected output</p><p className="mt-2 text-sm leading-6">{d.caseStudy.output}</p></div><div className="rounded-xl border border-line p-4"><p className="text-xs uppercase tracking-wider text-cyan">How to evaluate</p><p className="mt-2 text-sm leading-6">{d.caseStudy.evaluation}</p></div><div className="rounded-xl border border-line p-4"><p className="text-xs uppercase tracking-wider text-cyan">Deployment workflow</p><p className="mt-2 text-sm leading-6">{d.caseStudy.deployment}</p></div><div className="rounded-xl border border-[#D25B70]/20 bg-[#D25B70]/5 p-4"><p className="text-xs uppercase tracking-wider text-[#D25B70]">Evidence and limitations</p><p className="mt-2 text-sm leading-6 text-muted">{d.caseStudy.caveat}</p></div></div>
    </div> },
    { id:"limitations", title:"Limitations & Failure Cases", body:<div className="rounded-xl border border-line p-5"><p className="text-sm leading-6 text-muted">A model should not be used outside its assumptions without further validation. Common failure modes for this topic include:</p><ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-6 text-muted">{c.limitations.map(x=><li key={x}>{x}</li>)}</ul></div> },
    { id:"knowledge", title:"Knowledge Check", body:<div className="space-y-3">{c.quiz.map((item,i)=><div key={i} className="rounded-xl border border-line p-5"><p className="font-medium">{i+1}. {item.q}</p><ol className="mt-3 list-[upper-alpha] space-y-1.5 pl-6 text-sm leading-6 text-muted">{item.options.map((o,j)=><li key={j}>{o}</li>)}</ol><details className="mt-4 border-t border-line pt-3 text-sm"><summary className="cursor-pointer font-medium text-cyan">Reveal answer and explanation</summary><p className="mt-2 leading-6 text-muted">Answer: {item.options[item.answer]}. {item.explain}</p></details></div>)}</div> },
  ];
  return <div className="mx-auto max-w-[1500px] px-4 py-10 sm:px-6 xl:px-10"><Breadcrumbs trail={[{ label: GROUP_LABEL[t.group] }, { label: t.title }]} /><header className="relative mb-10 overflow-hidden rounded-[1.75rem] border border-line bg-surface/60 p-6 sm:p-9"><div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border border-cyan/15"/><div className="pointer-events-none absolute -right-3 -top-10 h-48 w-48 rounded-full border border-violet/20"/><p className="font-mono text-xs uppercase tracking-[.24em] text-cyan">ML ATLAS / MODULE {String(t.n).padStart(2,"0")} / 19</p><div className="mt-4 flex flex-wrap items-end justify-between gap-5"><div className="max-w-3xl"><h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">{t.title}</h1><p className="mt-3 max-w-2xl text-base leading-7 text-muted">{t.summary}</p></div><div className="font-mono text-xs text-muted">{GROUP_LABEL[t.group].toUpperCase()}<span className="mx-2 text-cyan">/</span>15 LEARNING SECTIONS</div></div></header><AlgorithmPage sections={sections}/><TopicNav slug={t.slug}/></div>;
}