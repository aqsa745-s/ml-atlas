import Link from "next/link";
import { ArrowUpRight, Github, Linkedin, Orbit, ExternalLink } from "lucide-react";
import { SITE } from "@/lib/site";

export default function Footer() {
  return <footer className="mt-24 border-t border-line/70 bg-[#142036] text-white">
    <div className="mx-auto grid max-w-[1500px] gap-9 px-4 py-14 sm:px-6 md:grid-cols-[1.25fr_1fr_1fr] xl:px-10">
      <div><Link href="/" className="inline-flex items-center gap-2 font-semibold tracking-tight text-white"><Orbit size={19} className="text-[#55D5C5]"/> {SITE.name}</Link><p className="mt-3 max-w-sm text-sm leading-6 text-[#C8D3E3]">{SITE.tagline}. A space to learn, experiment and turn mathematical ideas into practical machine-learning understanding.</p><p className="mt-6 text-xs font-mono uppercase tracking-[.18em] text-[#AFC1FF]">About the creator</p><p className="mt-2 font-semibold text-white">{SITE.creator}</p><p className="text-sm text-[#C8D3E3]">{SITE.creatorRole}</p></div>
      <div><p className="text-xs font-semibold uppercase tracking-[.16em] text-[#C8D3E3]">Explore</p><div className="mt-4 grid gap-3 text-sm"><Link href="/foundations" className="text-[#E5ECF6] hover:text-[#55D5C5]">Learning library</Link><Link href="/simulations" className="text-[#E5ECF6] hover:text-[#55D5C5]">Interactive labs</Link><Link href="/datasets" className="text-[#E5ECF6] hover:text-[#55D5C5]">Dataset explorer</Link><Link href="/artifacts" className="font-semibold text-[#55D5C5]">Digital Artifacts</Link></div></div>
      <div><p className="text-xs font-semibold uppercase tracking-[.16em] text-[#C8D3E3]">Connect</p><div className="mt-4 grid gap-3 text-sm"><a href={SITE.portfolio} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[#E5ECF6] hover:text-[#55D5C5]">Portfolio <ExternalLink size={13}/></a><a href={"https://github.com/aqsa745-s"} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[#E5ECF6] hover:text-[#55D5C5]">GitHub <Github size={14}/><ArrowUpRight size={12}/></a><a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[#E5ECF6] hover:text-[#55D5C5]">LinkedIn <Linkedin size={14}/><ArrowUpRight size={12}/></a><Link href="/about" className="pt-2 text-[#C8D3E3] hover:text-[#55D5C5]">About ML Atlas</Link></div></div>
    </div>
    <div className="border-t border-white/15"><div className="mx-auto flex max-w-[1500px] flex-wrap justify-between gap-3 px-4 py-4 text-[11px] text-[#C8D3E3] sm:px-6 xl:px-10"><span>© {new Date().getFullYear()} ML Atlas · Built for curious minds</span><span>Learn <span className="text-[#55D5C5]">·</span> Experiment <span className="text-[#55D5C5]">·</span> Apply</span></div></div>
  </footer>;
}
