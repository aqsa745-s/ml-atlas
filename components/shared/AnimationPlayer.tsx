"use client";
import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from "lucide-react";

/** Controlled stepper: parent owns `frame`; this drives it. */
export default function AnimationPlayer({ frame, total, onFrame, label }: { frame: number; total: number; onFrame: (f: number) => void; label?: string }) {
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  useEffect(() => {
    if (!playing) return;
    if (frame >= total - 1) { setPlaying(false); return; }
    const id = setTimeout(() => onFrame(frame + 1), 800 / speed);
    return () => clearTimeout(id);
  }, [playing, frame, total, speed, onFrame]);

  const btn = "grid h-9 w-9 place-items-center rounded-lg border border-line text-fg hover:bg-fg/5 disabled:opacity-40";
  return (
    <div className="glass flex flex-wrap items-center gap-3 rounded-xl p-3" role="group" aria-label="Animation controls">
      <button className={btn} aria-label="Reset" onClick={() => { setPlaying(false); onFrame(0); }}><RotateCcw size={16} /></button>
      <button className={btn} aria-label="Step back" disabled={frame <= 0} onClick={() => { setPlaying(false); onFrame(frame - 1); }}><SkipBack size={16} /></button>
      <button className={btn} aria-label={playing ? "Pause" : "Play"} onClick={() => { if (frame >= total - 1) onFrame(0); setPlaying(!playing); }}>{playing ? <Pause size={16} /> : <Play size={16} />}</button>
      <button className={btn} aria-label="Step forward" disabled={frame >= total - 1} onClick={() => { setPlaying(false); onFrame(frame + 1); }}><SkipForward size={16} /></button>
      <span className="font-mono text-sm tabular-nums text-muted">{label ?? "Step"} {frame + 1} / {total}</span>
      <label className="ml-auto flex items-center gap-2 text-xs text-muted">Speed
        <input type="range" min={0.25} max={4} step={0.25} value={speed} onChange={(e) => setSpeed(Number(e.target.value))} className="accent-indigo" aria-label="Animation speed" />
        <span className="w-8 font-mono">{speed}×</span>
      </label>
    </div>
  );
}
