/**
 * Swiss roll and its isometric unrolling.
 * Roll:      (t cos t, h, t sin t),   t in [1.5π, 4.5π]
 * Arc length along the spiral r = t:  s(t) = ½ (t √(1+t²) + asinh t)
 * Unrolled:  (s(t) − s_mid, h, 0)  – distances along the sheet are preserved,
 * which is exactly what Isomap tries to recover.
 */
import { mulberry32 } from "./rng";

const arc = (t: number) => 0.5 * (t * Math.sqrt(1 + t * t) + Math.asinh(t));

export function makeSwissRoll(n: number, seed = 7) {
  const rand = mulberry32(seed);
  const t0 = 1.5 * Math.PI, t1 = 4.5 * Math.PI;
  const sMid = (arc(t0) + arc(t1)) / 2;
  const scale = 0.16;
  const roll = new Float32Array(n * 3);
  const flat = new Float32Array(n * 3);
  const param = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = t0 + (t1 - t0) * rand();
    const h = (rand() - 0.5) * 14;
    roll.set([t * Math.cos(t) * scale, h * scale, t * Math.sin(t) * scale], i * 3);
    flat.set([(arc(t) - sMid) * scale, h * scale, 0], i * 3);
    param[i] = (t - t0) / (t1 - t0);
  }
  return { roll, flat, param };
}

/** Colour-blind-safe sequential ramp (viridis anchors). */
const STOPS: [number, number, number][] = [
  [0.267, 0.005, 0.329], [0.231, 0.322, 0.546], [0.128, 0.567, 0.551],
  [0.369, 0.789, 0.383], [0.993, 0.906, 0.144],
];
export function viridis(u: number): [number, number, number] {
  const x = Math.min(Math.max(u, 0), 1) * (STOPS.length - 1);
  const i = Math.min(Math.floor(x), STOPS.length - 2);
  const f = x - i;
  const a = STOPS[i], b = STOPS[i + 1];
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
}
