"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Command, Cpu, Orbit, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/site";
import { useUI } from "@/lib/store";

const SwissRollScene = dynamic(() => import("./SwissRollScene"), { ssr:false, loading:()=> <div className="skeleton h-full w-full"/> });
export default function Hero(){
 const reduce=useUI(s=>s.reduceMotion); const [m,setM]=useState(0);
 return <section className="mx-auto max-w-[1540px] px-4 pt-5 sm:px-6 xl:px-10">
  <div className="relative isolate overflow-hidden rounded-[2rem] border border-[#35534E] bg-[#142B2A] text-[#F1EFE6] shadow-[0_35px_120px_-55px_rgba(0,0,0,.95)]">
   <div className="pointer-events-none absolute inset-0 opacity-80" style={{backgroundImage:"radial-gradient(ellipse at 78% 18%,rgba(217,176,140,.18),transparent 34%),radial-gradient(ellipse at 8% 88%,rgba(185,94,82,.12),transparent 34%),linear-gradient(rgba(211,190,163,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(211,190,163,.045) 1px,transparent 1px)",backgroundSize:"auto,auto,64px 64px,64px 64px"}}/>
   <div className="relative grid min-h-[660px] gap-8 p-6 sm:p-10 lg:grid-cols-[.88fr_1.12fr] lg:items-center lg:p-14">
    <div className="relative z-10 flex flex-col justify-center">
     <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#D9B08C]/30 bg-[#D9B08C]/[.08] px-3 py-1.5 text-[10px] font-mono uppercase tracking-[.2em] text-[#FFCB9A]"><Sparkles size={13}/> Independent machine learning platform <span className="ml-1 h-1.5 w-1.5 rounded-full bg-[#D9B08C] shadow-[0_0_12px_rgba(217,176,140,.8)]"/></div>
     <p className="mt-8 font-mono text-[clamp(4rem,9vw,7.4rem)] font-semibold leading-[.8] tracking-[-.09em] text-[#F1EFE6]">ML<span className="text-[#D9B08C]">/</span><br/>ATLAS<span className="text-[#D1E8E2]">.</span></p>
     <h1 className="mt-8 max-w-2xl text-3xl font-semibold leading-[1.08] tracking-[-.045em] sm:text-[3.35rem]">Understand the mathematics.<br/><span className="bg-gradient-to-r from-[#FFCB9A] via-[#D9B08C] to-[#D9B08C] bg-clip-text text-transparent">Explore machine intelligence.</span></h1>
     <p className="mt-5 max-w-xl text-sm leading-7 text-[#B1C3BB] sm:text-base">{SITE.description} Learn by seeing how algorithms work, changing their inputs, running experiments and connecting model behaviour to real decisions.</p>
     <div className="mt-8 flex flex-wrap gap-3"><Button asChild size="lg" className="bg-[#D9B08C] text-[#142B2A] shadow-[0_8px_32px_rgba(217,176,140,.18)] hover:bg-[#FFCB9A]"><Link href="/topics/knn">Start exploring <ArrowRight size={17}/></Link></Button><Button asChild size="lg" variant="outline" className="border-[#52716B]/50 bg-white/[.035] text-[#F1EFE6] hover:bg-white/10"><Link href="/artifacts">Digital artifacts <Cpu size={16}/></Link></Button></div>
     <p className="mt-6 flex items-center gap-2 text-xs text-[#A9BDB5]"><Command size={13}/> Press Ctrl + K to search topics and tools <ArrowUpRight size={12}/></p>
     <div className="mt-10 grid max-w-lg grid-cols-3 border-t border-white/15 pt-5"><div><strong className="block font-mono text-3xl text-[#FFCB9A]">19</strong><span className="mt-1 block text-[10px] uppercase tracking-[.16em] text-[#A9BDB5]">Topics</span></div><div className="border-l border-white/15 pl-4"><strong className="block font-mono text-3xl text-[#FFCB9A]">15</strong><span className="mt-1 block text-[10px] uppercase tracking-[.16em] text-[#A9BDB5]">Learning sections</span></div><div className="border-l border-white/15 pl-4"><strong className="block font-mono text-3xl text-[#D1E8E2]">2D + 3D</strong><span className="mt-1 block text-[10px] uppercase tracking-[.16em] text-[#A9BDB5]">Visual exploration</span></div></div>
    </div>
    <figure className="relative min-h-[390px] overflow-hidden rounded-[1.5rem] border border-[#52716B]/30 bg-[#1B3836]/90 shadow-[0_20px_80px_-35px_rgba(211,151,91,.2)] lg:min-h-[550px]">
     <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_55%_45%,rgba(211,151,91,.13),transparent_60%)]"/>
     <div className="absolute left-5 top-5 z-10 flex items-center gap-2 rounded-full border border-white/15 bg-[#142B2A]/75 px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider text-[#D1E8E2]"><Orbit size={13} className="text-[#FFCB9A]"/> Interactive mathematical space</div>
     <div className="absolute inset-0"><SwissRollScene reduce={reduce} onMorph={setM}/></div>
     <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-[#142B2A] via-[#142B2A]/80 to-transparent p-5"><div><p className="font-mono text-[10px] uppercase tracking-[.2em] text-[#FFCB9A]">Explore the structure</p><p className="mt-1 text-sm text-[#D1E8E2]">Swiss roll · nonlinear manifold learning</p></div><p className="font-mono text-xs tabular-nums text-[#FFCB9A]">UNFOLD {(m*100).toFixed(0)}%</p></div>
    </figure>
   </div>
   <div className="relative flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-6 py-3 text-[10px] font-mono uppercase tracking-[.17em] text-[#A9BDB5] sm:px-10"><span>Mathematics <span className="text-[#D9B08C]">→</span> Data <span className="text-[#D9B08C]">→</span> Model <span className="text-[#D9B08C]">→</span> Insight</span><a href="#learning-path" className="inline-flex items-center gap-2 hover:text-white">Explore the platform <ArrowDown size={12}/></a></div>
  </div>
 </section>;
}
