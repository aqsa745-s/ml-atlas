"use client";
import { useEffect, useRef } from "react";

export interface Scale { x: (v: number) => number; y: (v: number) => number; ix: (px: number) => number; iy: (py: number) => number; w: number; h: number }
export interface Domain { xMin: number; xMax: number; yMin: number; yMax: number }

/** Responsive, HiDPI canvas with data-space scales. Parent supplies `draw`. */
export default function PlotCanvas2D({ domain, draw, height = 360, ariaLabel, xLabel, yLabel, onPointer }: {
  domain: Domain; draw: (ctx: CanvasRenderingContext2D, s: Scale) => void; height?: number; ariaLabel: string;
  xLabel?: string; yLabel?: string; onPointer?: (x: number, y: number, kind: "down" | "move" | "up") => void;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const drawRef = useRef(draw);
  drawRef.current = draw;
  const pad = { l: 46, r: 14, t: 12, b: 36 };

  const scaleFor = (w: number, h: number): Scale => {
    const pw = w - pad.l - pad.r, ph = h - pad.t - pad.b;
    const { xMin, xMax, yMin, yMax } = domain;
    return {
      x: (v) => pad.l + ((v - xMin) / (xMax - xMin)) * pw,
      y: (v) => pad.t + (1 - (v - yMin) / (yMax - yMin)) * ph,
      ix: (px) => xMin + ((px - pad.l) / pw) * (xMax - xMin),
      iy: (py) => yMin + (1 - (py - pad.t) / ph) * (yMax - yMin),
      w, h,
    };
  };

  useEffect(() => {
    const canvas = ref.current, box = wrap.current;
    if (!canvas || !box) return;
    const render = () => {
      const dpr = window.devicePixelRatio || 1;
      const w = box.clientWidth, h = height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = `${w}px`; canvas.style.height = `${h}px`;
      const ctx = canvas.getContext("2d")!;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const s = scaleFor(w, h);
      const css = getComputedStyle(document.documentElement);
      const line = `rgb(${css.getPropertyValue("--line")})`, muted = `rgb(${css.getPropertyValue("--muted")})`;
      // grid + axes
      ctx.font = "11px 'JetBrains Mono Variable', monospace";
      ctx.fillStyle = muted; ctx.strokeStyle = line; ctx.lineWidth = 1;
      const ticks = 5;
      for (let i = 0; i <= ticks; i++) {
        const xv = domain.xMin + ((domain.xMax - domain.xMin) * i) / ticks;
        const yv = domain.yMin + ((domain.yMax - domain.yMin) * i) / ticks;
        ctx.beginPath(); ctx.moveTo(s.x(xv), pad.t); ctx.lineTo(s.x(xv), h - pad.b); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(pad.l, s.y(yv)); ctx.lineTo(w - pad.r, s.y(yv)); ctx.stroke();
        ctx.textAlign = "center"; ctx.fillText(xv.toFixed(1), s.x(xv), h - pad.b + 14);
        ctx.textAlign = "right"; ctx.fillText(yv.toFixed(1), pad.l - 6, s.y(yv) + 4);
      }
      ctx.textAlign = "center";
      if (xLabel) ctx.fillText(xLabel, pad.l + (w - pad.l - pad.r) / 2, h - 6);
      if (yLabel) { ctx.save(); ctx.translate(12, pad.t + (h - pad.t - pad.b) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText(yLabel, 0, 0); ctx.restore(); }
      ctx.save();
      ctx.beginPath(); ctx.rect(pad.l, pad.t, w - pad.l - pad.r, h - pad.t - pad.b); ctx.clip();
      drawRef.current(ctx, s);
      ctx.restore();
    };
    render();
    const ro = new ResizeObserver(render);
    ro.observe(box);
    const mo = new MutationObserver(render); // re-render on theme change
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => { ro.disconnect(); mo.disconnect(); };
  });

  const toData = (e: React.PointerEvent) => {
    const r = ref.current!.getBoundingClientRect();
    const s = scaleFor(r.width, height);
    return [s.ix(e.clientX - r.left), s.iy(e.clientY - r.top)] as const;
  };
  return (
    <div ref={wrap} className="glass w-full overflow-hidden rounded-xl">
      <canvas
        ref={ref} role="img" aria-label={ariaLabel} className="block touch-none"
        onPointerDown={(e) => { if (!onPointer) return; dragging.current = true; (e.target as Element).setPointerCapture(e.pointerId); onPointer(...toData(e), "down"); }}
        onPointerMove={(e) => { if (onPointer && dragging.current) onPointer(...toData(e), "move"); }}
        onPointerUp={(e) => { if (!onPointer) return; dragging.current = false; onPointer(...toData(e), "up"); }}
      />
    </div>
  );
}
