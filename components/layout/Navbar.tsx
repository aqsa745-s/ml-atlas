"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import { NAV } from "@/lib/nav";
import { useUI } from "@/lib/store";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const setPalette = useUI((s) => s.setPaletteOpen);

  useEffect(() => { setOpen(null); setMobile(false); }, [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    const onClick = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(null); };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("mousedown", onClick); };
  }, []);

  return (
    <header ref={ref} className="sticky top-0 z-40 border-b border-line/70 bg-bg/75 backdrop-blur-lg">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-indigo focus:px-3 focus:py-2 focus:text-bg">Skip to content</a>
      <nav aria-label="Primary" className="mx-auto flex h-14 max-w-7xl items-center gap-4 px-4">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" className="text-cyan">
            <path d="M12 3c-5 0-9 4-9 9s4 9 9 9 9-4 9-9-3-6-6-6-5 2-5 5 2 4 4 4 3-1 3-3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          ML Atlas
        </Link>

        <ul className="ml-4 hidden items-center gap-1 lg:flex">
          {NAV.map((g) => (
            <li key={g.label} className="relative" onMouseEnter={() => setOpen(g.label)} onMouseLeave={() => setOpen(null)}>
              <button
                className="flex h-9 items-center gap-1 rounded-lg px-3 text-sm text-muted hover:bg-fg/5 hover:text-fg"
                aria-expanded={open === g.label}
                aria-haspopup="true"
                onClick={() => setOpen(open === g.label ? null : g.label)}
              >
                {g.label}
                <ChevronDown size={14} className={open === g.label ? "rotate-180 transition" : "transition"} />
              </button>
              {open === g.label && (
                <div className="absolute left-0 top-full pt-2">
                  <div className="glass grid min-w-[30rem] grid-cols-2 gap-6 rounded-xl p-4 shadow-glow" style={{ background: "rgb(var(--surface) / 0.96)" }}>
                    {g.columns.map((c) => (
                      <div key={c.heading}>
                        <p className="mb-2 text-xs font-medium text-muted">{c.heading}</p>
                        <ul className="space-y-0.5">
                          {c.items.map((it) => (
                            <li key={it.href}>
                              <Link href={it.href} className="block rounded-md px-2 py-1.5 text-sm hover:bg-fg/5">
                                {it.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </li>
          ))}
          <li><Link href="/artifacts" className="inline-flex h-9 items-center rounded-lg border border-[#da7b93]/35 bg-[#da7b93]/[.09] px-3 text-sm font-semibold text-[#da7b93] transition hover:border-[#da7b93]/70 hover:bg-[#da7b93]/15">Digital Artifacts <span className="ml-1 text-[10px]">↗</span></Link></li>
        </ul>

        <div className="ml-auto flex items-center gap-2">
          <button
            onClick={() => setPalette(true)}
            className="flex h-9 items-center gap-2 rounded-lg border border-line px-3 text-sm text-muted hover:text-fg"
            aria-label="Open command palette"
          >
            <Search size={15} />
            <span className="hidden sm:inline">Search topics</span>
            <kbd className="hidden rounded border border-line px-1.5 font-mono text-[11px] sm:inline">Ctrl K</kbd>
          </button>
          <ThemeToggle />
          <button className="grid h-9 w-9 place-items-center rounded-lg text-muted hover:bg-fg/5 lg:hidden" aria-label={mobile ? "Close menu" : "Open menu"} aria-expanded={mobile} onClick={() => setMobile(!mobile)}>
            {mobile ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {mobile && (
        <div className="max-h-[75vh] overflow-y-auto border-t border-line/70 bg-bg px-4 py-3 lg:hidden">
          <Link href="/artifacts" className="mb-3 block rounded-lg border border-[#da7b93]/35 bg-[#da7b93]/[.09] px-3 py-2 text-sm font-semibold text-[#da7b93]">Digital Artifacts ↗</Link>
          {NAV.map((g) => (
            <details key={g.label} className="border-b border-line/50 py-2">
              <summary className="cursor-pointer py-1 text-sm font-medium">{g.label}</summary>
              <ul className="space-y-1 pb-2 pl-3">
                {g.columns.flatMap((c) => c.items).map((it) => (
                  <li key={it.href}><Link href={it.href} className="block py-1 text-sm text-muted hover:text-fg">{it.title}</Link></li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      )}
    </header>
  );
}
