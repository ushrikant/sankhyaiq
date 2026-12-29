import shapes from "@/data/india-states.json";
import { STATES } from "@/lib/state-play";

// State outlines as rings of evenly spaced points, so a state can turn into a circle and back.
export const MAP = { w: shapes.width, h: shapes.height };
export type Shape = { name: string; d: string; x: number; y: number };
const ALL = new Map((shapes.shapes as Shape[]).map((g) => [g.name, g]));
export const shapeOf = (name: string) => ALL.get(name)!;
export const TINY = new Set(["Lakshadweep", "Andaman and Nicobar Islands", "Puducherry", "Dadra and Nagar Haveli and Daman and Diu", "Chandigarh", "Delhi", "Goa", "Sikkim"]);

export const N = 96;
type Pt = [number, number];
const rings = (d: string): Pt[][] => d.split("M").filter(Boolean).map((r) => r.replace(/Z/g, "").split("L").map((p) => p.split(",").map(Number) as Pt));
const signed = (r: Pt[]) => r.reduce((a, p, i) => { const q = r[(i + 1) % r.length]; return a + p[0] * q[1] - q[0] * p[1]; }, 0) / 2;

function ring(d: string): Float32Array {
  let r = rings(d).reduce((a, b) => (Math.abs(signed(b)) > Math.abs(signed(a)) ? b : a));
  if (signed(r) < 0) r = [...r].reverse();
  // Start from the point straight above the centre, so the outline does not twist on its way to a circle.
  const cx = r.reduce((a, p) => a + p[0], 0) / r.length, cy = r.reduce((a, p) => a + p[1], 0) / r.length;
  const s = r.reduce((best, p, i) => { const off = (q: Pt) => Math.abs(Math.atan2(q[0] - cx, cy - q[1])); return off(p) < off(r[best]) ? i : best; }, 0);
  r = [...r.slice(s), ...r.slice(0, s)];
  const len = r.map((p, i) => { const q = r[(i + 1) % r.length]; return Math.hypot(q[0] - p[0], q[1] - p[1]); });
  const total = len.reduce((a, b) => a + b, 0), out = new Float32Array(N * 2);
  let i = 0, run = 0;
  for (let k = 0; k < N; k++) {
    const at = (k / N) * total;
    while (run + len[i] < at && i < r.length - 1) run += len[i++];
    const t = len[i] ? (at - run) / len[i] : 0, p = r[i], q = r[(i + 1) % r.length];
    out[k * 2] = p[0] + (q[0] - p[0]) * t;
    out[k * 2 + 1] = p[1] + (q[1] - p[1]) * t;
  }
  return out;
}
const TURN = Array.from({ length: N }, (_, k) => [Math.sin((k / N) * 2 * Math.PI), -Math.cos((k / N) * 2 * Math.PI)] as Pt);
export function circle(cx: number, cy: number, r: number): Float32Array {
  const out = new Float32Array(N * 2);
  TURN.forEach(([x, y], k) => { out[k * 2] = cx + x * r; out[k * 2 + 1] = cy + y * r; });
  return out;
}
const RINGS = STATES.map((s) => (TINY.has(s.name) ? null : ring(shapeOf(s.name).d)));
// State i on the map, at scale k and shifted by ox, oy.
export function onMap(i: number, k: number, ox: number, oy: number): Float32Array {
  const base = RINGS[i], g = shapeOf(STATES[i].name);
  if (!base) return circle(g.x * k + ox, g.y * k + oy, Math.max(4, 6 * k));
  const out = new Float32Array(N * 2);
  for (let j = 0; j < N; j++) { out[j * 2] = base[j * 2] * k + ox; out[j * 2 + 1] = base[j * 2 + 1] * k + oy; }
  return out;
}
export function toPath(p: Float32Array): string {
  let s = "M";
  for (let j = 0; j < N; j++) s += `${j ? "L" : ""}${p[j * 2].toFixed(1)},${p[j * 2 + 1].toFixed(1)}`;
  return `${s}Z`;
}

// Box around one state, for drawing it on its own.
const boxes = new Map<string, { x: number; y: number; w: number; h: number }>();
export function boxOf(name: string) {
  let b = boxes.get(name);
  if (!b) {
    const pts = rings(shapeOf(name).d).flat(), xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    const x = Math.min(...xs), y = Math.min(...ys);
    b = { x, y, w: Math.max(...xs) - x, h: Math.max(...ys) - y };
    boxes.set(name, b);
  }
  return b;
}
