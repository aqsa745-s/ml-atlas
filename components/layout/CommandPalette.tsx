"use client";
import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useUI } from "@/lib/store";
import { GROUP_LABEL, TOPICS } from "@/lib/topics";
import { SECTIONS } from "@/lib/sections";

export default function CommandPalette() {
  const { paletteOpen, setPaletteOpen } = useUI();
  const router = useRouter();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        useUI.getState().setPaletteOpen(!useUI.getState().paletteOpen);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (href: string) => { setPaletteOpen(false); router.push(href); };
  if (!paletteOpen) return null;

  const item = "flex cursor-pointer items-center justify-between rounded-md px-3 py-2 text-sm aria-selected:bg-indigo/15";
  return (
    <div className="fixed inset-0 z-50 grid place-items-start bg-black/55 px-4 pt-[14vh]" onMouseDown={() => setPaletteOpen(false)}>
      <div onMouseDown={(e) => e.stopPropagation()} className="mx-auto w-full max-w-xl">
        <Command label="Jump to a topic or lab" className="glass overflow-hidden rounded-xl shadow-glow" style={{ background: "rgb(var(--surface) / 0.98)" }} onKeyDown={(e) => e.key === "Escape" && setPaletteOpen(false)}>
          <Command.Input autoFocus placeholder="Jump to a topic or lab…" className="w-full border-b border-line bg-transparent px-4 py-3 text-sm outline-none placeholder:text-muted" />
          <Command.List className="max-h-80 overflow-y-auto p-2">
            <Command.Empty className="px-3 py-6 text-center text-sm text-muted">Nothing matches that search. Try a topic such as “SVM” or “PCA”.</Command.Empty>
            <Command.Group heading="Topics" className="text-xs text-muted [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1">
              {TOPICS.map((t) => (
                <Command.Item key={t.slug} value={`${t.title} ${t.summary}`} onSelect={() => go(`/topics/${t.slug}`)} className={item}>
                  <span className="text-fg">{t.n}. {t.title}</span>
                  <span className="text-xs text-muted">{GROUP_LABEL[t.group]}</span>
                </Command.Item>
              ))}
            </Command.Group>
            <Command.Group heading="Labs and resources" className="mt-1 text-xs text-muted [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1">
              {SECTIONS.map((s) => (
                <Command.Item key={s.slug} value={`${s.title} ${s.summary}`} onSelect={() => go(s.href)} className={item}>
                  <span className="text-fg">{s.title}</span>
                </Command.Item>
              ))}
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}
