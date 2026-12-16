"use client";
import { useEffect, useState } from "react";
import { Zap, ZapOff } from "lucide-react";
import { useUI } from "@/lib/store";

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { reduceMotion, setReduceMotion } = useUI();
  useEffect(() => setMounted(true), []);
  const btn = "grid h-9 w-9 place-items-center rounded-lg text-muted hover:text-fg hover:bg-fg/5";
  return (
    <div className="flex items-center gap-1">
      <button className={btn} aria-pressed={reduceMotion} aria-label={reduceMotion ? "Turn animations on" : "Reduce motion"} title="Reduce motion" onClick={() => setReduceMotion(!reduceMotion)}>
        {mounted ? (reduceMotion ? <ZapOff size={17} /> : <Zap size={17} />) : <span className="h-4 w-4" />}
      </button>
    </div>
  );
}
