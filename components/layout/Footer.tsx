import Link from "next/link";
import { ArrowUpRight, Github, Linkedin, Orbit, ExternalLink } from "lucide-react";
import { SITE } from "@/lib/site";

export default function Footer() {
  return <footer className="mt-24 border-t border-line/70 bg-[#141F21]">
    <div className="mx-auto grid max-w-[1500px] gap-9 px-4 py-14 sm:px-6 md:grid-cols-[1.25fr_1fr_1fr] xl:px-10">
      <div><Link href="/" className="inline-flex items-center gap-2 font-semibold tracking-tight text-fg"><Orbit size={19} className="text-cyan"/> {SITE.name}</Link><p className="mt-3 max-w-sm text-sm leading-6 text-muted">{SITE.tagline}. A space to learn, experiment and turn mathematical ideas into practical machine-learning understanding.</p><p className="mt-6 text-xs font-mono uppercase tracking-[.18em] text-[#286D70]">About the creator</p><p className="mt-2 font-semibold text-fg">{SITE.creator}</p><p className="text-sm text-muted">{SITE.creatorRole}</p></div>
      <div><p className="text-xs font-semibold uppercase tracking-[.16em] text-muted">Explore</p><div className="mt-4 grid gap-3 text-sm"><Link href="/foundations" className="hover:text-cyan">Learning library</Link><Link href="/simulations" className="hover:text-cyan">Interactive labs</Link><Link href="/datasets" className="hover:text-cyan">Dataset explorer</Link><Link href="/artifacts" className="font-semibold text-cyan">Digital Artifacts</Link></div></div>
      <div><p className="text-xs font-semibold uppercase tracking-[.16em] text-muted">Connect</p><div className="mt-4 grid gap-3 text-sm"><a href={SITE.portfolio} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-cyan">Portfolio <ExternalLink size={13}/></a><a href={"https://github.com/aqsa745-s"} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-cyan">GitHub <Github size={14}/><ArrowUpRight size={12}/></a><a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-cyan">LinkedIn <Linkedin size={14}/><ArrowUpRight size={12}/></a><Link href="/about" className="pt-2 text-muted hover:text-cyan">About ML Atlas</Link></div></div>
    </div>
    <div className="border-t border-line/60"><div className="mx-auto flex max-w-[1500px] flex-wrap justify-between gap-3 px-4 py-4 text-[11px] text-muted sm:px-6 xl:px-10"><span>© {new Date().getFullYear()} ML Atlas · Built for curious minds</span><span>Learn <span className="text-cyan">·</span> Experiment <span className="text-cyan">·</span> Apply</span></div></div>
  </footer>;
}
