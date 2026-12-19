"use client";
import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, CircleDot } from "lucide-react";
import { cn } from "@/lib/utils";

export interface PageSection { id:string; title:string; body:React.ReactNode }

export default function AlgorithmPage({sections}:{sections:PageSection[]}){
 const [activeId,setActiveId]=useState(sections[0]?.id);
 const activeIndex=Math.max(0,sections.findIndex(section=>section.id===activeId));
 const active=sections[activeIndex] ?? sections[0];
 const progress=useMemo(()=>((activeIndex+1)/sections.length)*100,[activeIndex,sections.length]);
 const go=(index:number)=>{const next=sections[index];if(next)setActiveId(next.id);};
 return <div className="atlas-algorithm-workspace grid gap-5 lg:grid-cols-[18rem_minmax(0,1fr)] xl:gap-7">
  <aside className="lg:sticky lg:top-20 lg:h-[calc(100vh-6rem)] lg:self-start">
   <nav aria-label="Algorithm learning workspace" className="rounded-2xl border border-line bg-surface/80 p-3 shadow-[0_20px_60px_-45px_rgba(0,0,0,.85)] lg:flex lg:h-full lg:flex-col lg:overflow-hidden">
    <div className="px-2 pb-3 pt-2">
     <p className="font-mono text-[10px] uppercase tracking-[.2em] text-[#B987E8]">Learning workspace / {sections.length}</p>
     <div className="mt-3 flex items-center justify-between text-xs"><span className="font-medium text-fg">Your progress</span><span className="font-mono text-muted">{String(activeIndex+1).padStart(2,"0")} / {sections.length}</span></div>
     <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line"><div className="h-full rounded-full bg-gradient-to-r from-[#B987E8] to-[#30243D] transition-all duration-300" style={{width:`${progress}%`}}/></div>
    </div>
    <ol className="flex gap-1 overflow-x-auto pb-1 lg:block lg:flex-1 lg:overflow-y-auto lg:overflow-x-hidden">
     {sections.map((section,index)=>{
      const selected=section.id===activeId;
      return <li key={section.id} className="shrink-0 lg:mb-1">
       <button type="button" onClick={()=>go(index)} aria-current={selected?"step":undefined} className={cn("flex min-h-10 w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs transition-all",selected?"border border-[#B987E8]/35 bg-[#B987E8]/[.11] text-fg shadow-[inset_2px_0_0_#B987E8]":"border border-transparent text-muted hover:border-line hover:bg-fg/[.035] hover:text-fg")}>
        <span className={cn("grid h-6 w-6 shrink-0 place-items-center rounded-lg font-mono text-[10px]",selected?"bg-[#B987E8] text-[#171321]":"bg-fg/[.055] text-[#B987E8]")}>{selected?<CircleDot size={13}/>:String(index+1).padStart(2,"0")}</span>
        <span className="whitespace-nowrap lg:whitespace-normal">{section.title}</span>
        {index<activeIndex&&<CheckCircle2 size={13} className="ml-auto hidden shrink-0 text-[#B987E8] lg:block"/>}
       </button>
      </li>;
     })}
    </ol>
    <p className="hidden border-t border-line px-2 pt-3 text-[10px] leading-5 text-muted lg:block">Select a section to open its dedicated learning workspace.</p>
   </nav>
  </aside>
  <section className="min-w-0 overflow-hidden rounded-2xl border border-line bg-surface/45 shadow-[0_24px_70px_-55px_rgba(0,0,0,.9)]" aria-live="polite">
   {active&&<>
    <header className="border-b border-line bg-gradient-to-r from-[#B987E8]/[.09] via-transparent to-[#30243D]/[.07] px-5 py-5 sm:px-8 sm:py-7">
     <div className="flex flex-wrap items-center justify-between gap-3"><p className="font-mono text-[10px] uppercase tracking-[.2em] text-[#B987E8]">Section {String(activeIndex+1).padStart(2,"0")} / {sections.length}</p><span className="rounded-full border border-line bg-bg/70 px-3 py-1 text-[10px] font-mono text-muted">ML ATLAS · LEARNING STUDIO</span></div>
     <h2 className="mt-3 text-2xl font-semibold tracking-tight text-fg sm:text-3xl">{active.title}</h2>
     <p className="mt-2 text-xs leading-5 text-muted">Explore this section, interact with its learning material, then continue when you are ready.</p>
    </header>
    <div className="min-w-0 p-4 sm:p-7 lg:p-8">{active.body}</div>
    <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-bg/45 px-4 py-4 sm:px-7">
     <button type="button" onClick={()=>go(activeIndex-1)} disabled={activeIndex===0} className="inline-flex items-center gap-2 rounded-xl border border-line px-4 py-2.5 text-sm font-medium text-muted transition hover:border-[#B987E8]/50 hover:text-fg disabled:cursor-not-allowed disabled:opacity-35"><ArrowLeft size={15}/> Previous</button>
     <span className="text-[10px] font-mono uppercase tracking-[.15em] text-muted">{activeIndex+1===sections.length?"Workspace complete":"Continue learning"}</span>
     <button type="button" onClick={()=>go(activeIndex+1)} disabled={activeIndex===sections.length-1} className="inline-flex items-center gap-2 rounded-xl bg-[#B987E8] px-4 py-2.5 text-sm font-semibold text-[#171321] transition hover:bg-[#E9A6C9] disabled:cursor-not-allowed disabled:opacity-35">Next section <ArrowRight size={15}/></button>
    </footer>
   </>}
  </section>
 </div>;
}
