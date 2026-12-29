"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { niceTicks } from "@/components/charts/theme";
import { ordinal } from "@/components/stage/kit";
import { calm, ease, useIso, useWidth } from "@/components/play/kit";
import type { Paint } from "@/components/play/paint";
import { STATES, breaks, group, place, ranked, short, type Measure } from "@/lib/state-play";
import { MAP, TINY, circle, onMap, shapeOf, toPath } from "./geo";

export type View = "map" | "rank" | "pair";
// Large states first, so small circles always sit on top.
const DRAW = STATES.map((_, i) => i).sort((a, b) => STATES[b].pop - STATES[a].pop);
const MOST = Math.max(...STATES.map((s) => s.pop));

// Tick values for a multiplying scale: 1, 2 and 5 times each power of ten, thinned to what fits.
function logTicks(a: number, b: number, most: number) {
  const all: number[] = [];
  for (let e = Math.floor(Math.log10(a)); e <= Math.ceil(Math.log10(b)); e++) for (const k of [1, 2, 5]) { const v = k * 10 ** e; if (v >= a && v <= b) all.push(v); }
  const tens = all.filter((v) => Math.abs(Math.log10(v) - Math.round(Math.log10(v))) < 1e-9);
  const set = all.length > most && tens.length > 1 ? tens : all;
  const step = Math.ceil(set.length / most);
  return set.filter((_, i) => i % step === 0);
}
function axis(m: Measure, list: number[], r0: number, r1: number, most: number) {
  const v = list.map((i) => m.get(STATES[i])!), lo = Math.min(...v), hi = Math.max(...v);
  if (m.log) {
    const a = Math.log(lo * 0.78), b = Math.log(hi * 1.28);
    return { at: (x: number) => r0 + ((Math.log(x) - a) / (b - a)) * (r1 - r0), ticks: logTicks(lo * 0.78, hi * 1.28, most) };
  }
  const top = hi * 1.07;
  return { at: (x: number) => r0 + (x / top) * (r1 - r0), ticks: niceTicks(0, top, most) };
}

export default function Stage({ view, m, m2, paint, hide, picked, pick }: { view: View; m: Measure; m2: Measure; paint: Paint; hide: boolean; picked: string; pick: (n: string) => void }) {
  const [box, W, ready] = useWidth<HTMLDivElement>(640);
  const wide = W >= 560;
  const cut = useMemo(() => breaks(m), [m]);
  const shown = useMemo(() => STATES.map((s, i) => i).filter((i) => !(hide && STATES[i].ut)), [hide]);
  const list = useMemo(() => shown.map((i) => STATES[i]), [shown]);
  const order = useMemo(() => ranked(m, list).map((s) => STATES.indexOf(s)), [m, list]);
  const both = useMemo(() => shown.filter((i) => m.get(STATES[i]) !== null && m2.get(STATES[i]) !== null), [shown, m, m2]);

  // Sizes for each view
  const cols = W >= 760 ? 2 : 1, per = Math.ceil(order.length / cols), rowH = cols === 2 ? 34 : wide ? 25 : 28, gap = 26, colW = (W - (cols - 1) * gap) / cols, nameW = wide ? 134 : 120, valW = 78;
  const H = view === "map" ? Math.round(Math.min(W * (MAP.h / MAP.w), 690)) : view === "rank" ? per * rowH + 12 : wide ? 620 : 440;
  const pad = { l: wide ? 78 : 58, r: 12, t: 30, b: 52 };
  const X = axis(m, both, pad.l, W - pad.r, wide ? 6 : 4), Y = axis(m2, both, H - pad.b, pad.t, 6);
  const R = (i: number) => Math.max(wide ? 5 : 4, Math.sqrt(STATES[i].pop / MOST) * (wide ? 38 : 22));
  const top = order.length ? m.get(STATES[order[0]])! : 1;
  const row = (k: number) => { const c = Math.floor(k / per), r = k % per, x0 = c * (colW + gap) + nameW + 10; return { x0, y: r * rowH + rowH / 2 + 6, len: (m.get(STATES[order[k]])! / top) * (colW - nameW - valW - 22) }; };
  const k = Math.min((W - 8) / MAP.w, (H - 8) / MAP.h), ox = (W - MAP.w * k) / 2, oy = (H - MAP.h * k) / 2;

  const spot = (i: number): { x: number; y: number; r: number } => {
    const g = shapeOf(STATES[i].name);
    if (view === "rank") { const p = order.indexOf(i); if (p >= 0) { const q = row(p); return { x: q.x0 + q.len, y: q.y, r: wide ? 8 : 7 }; } }
    if (view === "pair" && both.includes(i)) return { x: X.at(m.get(STATES[i])!), y: Y.at(m2.get(STATES[i])!), r: R(i) };
    return { x: g.x * k + ox, y: g.y * k + oy, r: 0 };
  };

  // The outlines move outside React, so phones stay smooth.
  const nodes = useRef<(SVGPathElement | null)[]>([]), now = useRef<Float32Array[] | null>(null), was = useRef({ view, W });
  const [rest, setRest] = useState(true);
  const key = `${view}|${m.id}|${view === "pair" ? m2.id : ""}|${hide}|${W}|${H}`;
  useIso(() => {
    const to = STATES.map((_, i) => { if (view === "map") return onMap(i, k, ox, oy); const s = spot(i); return circle(s.x, s.y, s.r); });
    const put = (all: Float32Array[]) => all.forEach((p, i) => nodes.current[i]?.setAttribute("d", toPath(p)));
    const from = now.current, before = was.current;
    was.current = { view, W };
    if (!from || !ready || calm() || before.W !== W || (view === "map" && before.view === "map")) { now.current = to; put(to); setRest(true); return; }
    setRest(false);
    const lag = STATES.map((_, i) => { const p = order.indexOf(i); return ((p < 0 ? 0 : p) / STATES.length) * 260; }), t0 = performance.now(), D = 820;
    let id = 0;
    const step = (t: number) => {
      const live = from.map((a, i) => { const p = ease(Math.min(1, Math.max(0, (t - t0 - lag[i]) / D))), b = to[i], out = new Float32Array(a.length); for (let j = 0; j < out.length; j++) out[j] = a[j] + (b[j] - a[j]) * p; return out; });
      now.current = live;
      put(live);
      if (t - t0 < D + 270) id = requestAnimationFrame(step); else { now.current = to; put(to); setRest(true); }
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
    // The key holds everything that moves a shape.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, ready]);

  const colour = (i: number) => { const s = STATES[i], v = m.get(s); return (hide && s.ut) || v === null ? `${paint.ink}26` : paint.ramp[group(v, cut)]; };
  const tip = (i: number) => {
    const s = STATES[i], v = m.get(s), p = place(m, s, list), w = m2.get(s);
    if (v === null) return `No figure|${short(s.name)}`;
    return `${m.show(v)}|${short(s.name)}${view === "pair" ? (w === null ? "" : `|${m2.name}: ${m2.show(w)}`) : p && !(hide && s.ut) ? `|${ordinal(p)} of ${order.length}` : ""}`;
  };
  const flat = view === "map" && rest;
  const chosen = STATES.findIndex((s) => s.name === picked), ringOn = rest && chosen >= 0 && !(hide && STATES[chosen].ut);

  // Names on the two-measure chart, placed only where there is room.
  const names = useMemo(() => {
    if (view !== "pair") return [];
    const used: [number, number, number, number][] = both.map((i) => { const s = spot(i), q = s.r * 0.8 + (STATES[i].name === picked ? 5 : 0); return [s.x - q, s.y - q, s.x + q, s.y + q]; });
    const out: { i: number; x: number; y: number }[] = [];
    const queue = [...both].sort((a, b) => (STATES[b].name === picked ? 1 : 0) - (STATES[a].name === picked ? 1 : 0) || STATES[b].pop - STATES[a].pop);
    for (const i of queue) {
      if (out.length >= (wide ? 26 : 9)) break;
      const s0 = spot(i), s = { ...s0, r: s0.r + (STATES[i].name === picked ? 5 : 0) }, w = short(STATES[i].name).length * 6.7 + 4;
      const tries: [number, number][] = [[s.x + s.r + 5, s.y - 8], [s.x - s.r - 5 - w, s.y - 8], [s.x - w / 2, s.y - s.r - 19], [s.x - w / 2, s.y + s.r + 3], [s.x - w, s.y + s.r * 0.8 + 4], [s.x, s.y - s.r * 0.8 - 20], [s.x, s.y + s.r * 0.8 + 4], [s.x - w, s.y - s.r * 0.8 - 20]];
      const ok = tries.find(([x, y]) => x > pad.l + 2 && x + w < W - 2 && y > 0 && y + 16 < H - pad.b && !used.some((u) => x < u[2] && x + w > u[0] && y < u[3] && y + 16 > u[1]));
      if (!ok) continue;
      used.push([ok[0], ok[1], ok[0] + w, ok[1] + 16]);
      out.push({ i, x: ok[0], y: ok[1] + 12.5 });
    }
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, picked]);

  const [late, setLate] = useState(false);
  useEffect(() => { if (!rest) { setLate(false); return; } const t = setTimeout(() => setLate(true), 30); return () => clearTimeout(t); }, [rest, key]);
  const fade = { opacity: late && rest ? 1 : 0, transition: "opacity .35s" };
  const text = { fill: paint.ink, fontSize: 13 };

  return (
    <div ref={box} className="relative w-full" style={{ height: ready ? H : undefined, transition: "height .5s cubic-bezier(.22,1,.36,1)" }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height={ready ? H : undefined} role="img" aria-label={`${m.name} for each state and union territory. ${view === "map" ? "Shown on a map of India." : view === "rank" ? "Ranked from highest to lowest." : `Shown against ${m2.name.toLowerCase()}.`} Every figure is in the table at the end of the page.`} className="block overflow-visible">
        {view === "pair" && (
          <g style={fade}>
            {Y.ticks.map((t) => <g key={`y${t}`}><path d={`M${pad.l} ${Y.at(t)}H${W - pad.r}`} stroke={paint.ink} strokeOpacity={0.18} /><text x={pad.l - 8} y={Y.at(t) + 4.5} textAnchor="end" {...text}>{m2.tick(t).replace("Rs ", "")}</text></g>)}
            {X.ticks.map((t) => <g key={`x${t}`}><path d={`M${X.at(t)} ${pad.t}V${H - pad.b}`} stroke={paint.ink} strokeOpacity={0.18} /><text x={X.at(t)} y={H - pad.b + 19} textAnchor="middle" {...text}>{m.tick(t).replace("Rs ", "")}</text></g>)}
            <text x={W - pad.r} y={H - 6} textAnchor="end" {...text} fontWeight={600}>{m.axis} →</text>
            <text x={0} y={13} {...text} fontWeight={600}>↑ {m2.axis}</text>
          </g>
        )}
        {view === "rank" && order.map((i, p) => { const q = row(p); return <rect key={STATES[i].name} x={q.x0} y={q.y - 3} height={6} rx={3} width={Math.max(2, q.len)} fill={colour(i)} opacity={0.5} style={{ ...fade, opacity: late && rest ? 0.5 : 0 }} />; })}

        {/* Crisp outlines while the map is at rest */}
        <g transform={`translate(${ox} ${oy}) scale(${k})`} style={{ opacity: flat ? 1 : 0, pointerEvents: flat ? undefined : "none" }}>
          {view === "map" && STATES.map((s, i) => <path key={s.name} d={shapeOf(s.name).d} fill={colour(i)} stroke={paint.ground} strokeWidth={0.9} vectorEffect="non-scaling-stroke" strokeLinejoin="round" data-tip={tip(i)} onClick={() => pick(s.name)} className="cursor-pointer hover:opacity-80" style={{ transition: "fill .5s" }} />)}
          {view === "map" && STATES.map((s, i) => TINY.has(s.name) && <circle key={s.name} cx={shapeOf(s.name).x} cy={shapeOf(s.name).y} r={6} fill={colour(i)} stroke={paint.ink} strokeWidth={1.4} vectorEffect="non-scaling-stroke" data-tip={tip(i)} onClick={() => pick(s.name)} className="cursor-pointer" style={{ transition: "fill .5s" }} />)}
          {flat && ringOn && (TINY.has(picked) ? <circle cx={shapeOf(picked).x} cy={shapeOf(picked).y} r={10} fill="none" stroke={paint.ink} strokeWidth={3} vectorEffect="non-scaling-stroke" pointerEvents="none" /> : <path d={shapeOf(picked).d} fill="none" stroke={paint.ink} strokeWidth={3} vectorEffect="non-scaling-stroke" strokeLinejoin="round" pointerEvents="none" />)}
        </g>

        {/* The same states as shapes that can travel */}
        <g style={{ opacity: flat ? 0 : 1, pointerEvents: flat ? "none" : undefined }}>
          {DRAW.map((i) => <path key={STATES[i].name} ref={(n) => { nodes.current[i] = n; }} fill={colour(i)} stroke={paint.ground} strokeWidth={view === "pair" ? 2 : 1} data-tip={tip(i)} onClick={() => pick(STATES[i].name)} className="cursor-pointer" style={{ transition: "fill .5s" }} />)}
          {!flat && ringOn && spot(chosen).r > 0 && <circle cx={spot(chosen).x} cy={spot(chosen).y} r={spot(chosen).r + 4} fill="none" stroke={paint.ink} strokeWidth={2.5} pointerEvents="none" />}
        </g>

        {view === "rank" && (
          <g style={fade}>
            {order.map((i, p) => {
              const q = row(p), s = STATES[i], on = s.name === picked;
              return (
                <g key={s.name} onClick={() => pick(s.name)} className="cursor-pointer" data-tip={tip(i)}>
                  <rect x={q.x0 - nameW - 10} y={q.y - rowH / 2} width={colW} height={rowH} fill={on ? `${paint.ink}1f` : "transparent"} rx={6} />
                  <text x={q.x0 - 10} y={q.y + 4.5} textAnchor="end" {...text} fontWeight={on ? 600 : 400}>{short(s.name)}</text>
                  <text x={q.x0 + q.len + 14} y={q.y + 5.5} fill={paint.ink} style={{ fontFamily: "var(--font-playfair)", fontSize: 18 }}>{m.show(m.get(s)!).replace(/ per sq km| sq km| days/, "")}</text>
                </g>
              );
            })}
          </g>
        )}
        {view === "pair" && <g style={{ ...fade, pointerEvents: "none" }}>{names.map((n) => <text key={n.i} x={n.x} y={n.y} {...text} fontWeight={STATES[n.i].name === picked ? 600 : 400} stroke={paint.ground} strokeWidth={4} strokeLinejoin="round" paintOrder="stroke">{short(STATES[n.i].name)}</text>)}</g>}
      </svg>
    </div>
  );
}
