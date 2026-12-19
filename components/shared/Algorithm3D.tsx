"use client";
import dynamic from "next/dynamic";

const Algorithm3DScene = dynamic(() => import("./Algorithm3DScene"), {
  ssr: false,
  loading: () => <div className="grid h-full place-items-center text-xs text-muted">Preparing animated 3D scene…</div>,
});

export default function Algorithm3D({ slug, title }: { slug: string; title: string }) {
  return (
    <div className="space-y-4 rounded-2xl border border-line bg-surface/50 p-4 sm:p-5">
      <div>
        <p className="font-mono text-[10px] uppercase tracking-[.2em] text-violet">04 / interactive 3D experience</p>
        <h3 className="mt-1 text-lg font-semibold">{title}: 3D concept model</h3>
        <p className="mt-1 text-sm text-muted">Each topic now has its own 3D representation with subtle motion. Drag to rotate, scroll to zoom and right-drag to pan.</p>
      </div>
      <div className="h-[390px] overflow-hidden rounded-xl border border-line bg-[#111827]">
        <Algorithm3DScene slug={slug} />
      </div>
      <div className="flex flex-wrap items-center gap-3 text-[10px] text-muted">
        <span className="inline-flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-[#62D7E8]" /> Data / structure</span>
        <span className="inline-flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-[#A78BFA]" /> Model / geometry</span>
        <span className="inline-flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-[#F6B96B]" /> Key points</span>
        <span className="ml-auto rounded-full border border-line px-2.5 py-1">Auto-motion · Orbit controls</span>
      </div>
      <p className="text-xs leading-5 text-muted">Illustrative 3D visualization for understanding the concept. Rotate the scene to inspect it from different angles.</p>
    </div>
  );
}
