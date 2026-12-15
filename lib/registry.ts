/** Counts reflect the topic-linked modules shipped in this version. */
export interface Counter { key: string; label: string; built: number; target: number }
export const COUNTERS: Counter[] = [
  { key: "viz2d", label: "2D topic visualizations", built: 19, target: 19 },
  { key: "viz3d", label: "3D topic visualizations", built: 19, target: 19 },
  { key: "anim", label: "Dedicated reversible animations", built: 0, target: 8 },
  { key: "sim", label: "Live calculation labs", built: 19, target: 19 },
  { key: "whatif", label: "What-if interpretation labs", built: 19, target: 19 },
  { key: "artifacts", label: "Functional artifact workspaces", built: 95, target: 95 },
  { key: "datasets", label: "Public dataset records", built: 3, target: 3 },
  { key: "questions", label: "Topic knowledge-check questions", built: 57, target: 30 },
  { key: "python", label: "Topic Python examples", built: 19, target: 10 },
];
