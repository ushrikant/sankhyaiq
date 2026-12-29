"use client";

import { ordinal } from "@/components/stage/kit";
import type { Paint } from "@/components/play/paint";
import { Choose } from "@/components/play/kit";
import { MEASURES, STATES, byName, place, short, type Measure } from "@/lib/state-play";
import { TINY, boxOf, shapeOf } from "./geo";

export function Outline({ name, fill, className = "", scale }: { name: string; fill: string; className?: string; scale?: number }) {
  const b = boxOf(name), p = Math.max(b.w, b.h) * 0.03 + 0.3;
  const w = b.w + 2 * p, h = b.h + 2 * p;
  return <svg viewBox={`${b.x - p} ${b.y - p} ${w} ${h}`} className={className} style={scale ? { width: w * scale, height: h * scale } : undefined} aria-hidden><path d={shapeOf(name).d} fill={fill} strokeLinejoin="round" /></svg>;
}

const spread = (m: Measure) => {
  const v = STATES.map((s) => m.get(s)).filter((x): x is number => x !== null), f = (x: number) => (m.log ? Math.log(x) : x), a = f(Math.min(...v)), b = f(Math.max(...v));
  return (x: number) => ((f(x) - a) / (b - a)) * 100;
};
const SPREAD = new Map(MEASURES.map((m) => [m.id, spread(m)]));

// One state, with a strip for each measure. Every tick is a state. The tall one is this state.
export default function Card({ name, set, paint, on, setMeasure }: { name: string; set: (n: string) => void; paint: Paint; on: string; setMeasure: (id: Measure["id"]) => void }) {
  const s = byName.get(name) ?? STATES[0];
  return (
    <div className="rounded-[6px] p-4 sm:p-5" style={{ background: `${paint.ink}12` }}>
      <div data-nopic><Choose id="cs-state" label="Choose a state" v={s.name} set={set} th={paint} items={STATES.map((x) => [x.name, short(x.name)])} /></div>
      <div className="flex items-center gap-4 mt-4">
        <div className="w-[92px] h-[92px] shrink-0 grid place-items-center"><Outline name={s.name} fill={paint.ramp[2]} className="max-w-full max-h-full w-[92px] h-[92px]" /></div>
        <div className="min-w-0">
          <p className="font-playfair text-[30px] leading-[31px] tracking-[-0.4px] text-balance">{short(s.name)}</p>
          <p className="font-plex text-[13px] leading-[18px] mt-1" style={{ color: paint.soft }}>{s.ut ? "Union territory" : "State"}. Capital: {s.capital}{s.also ? ` (${s.also})` : ""}{TINY.has(s.name) ? ". Drawn larger than its true size" : ""}</p>
        </div>
      </div>
      <ul className="mt-3">
        {MEASURES.map((m) => {
          const v = m.get(s), p = place(m, s), at = SPREAD.get(m.id)!, n = STATES.filter((x) => m.get(x) !== null).length;
          return (
            <li key={m.id} className="border-t" style={{ borderColor: `${paint.ink}26` }}>
              <button type="button" onClick={() => setMeasure(m.id)} aria-pressed={on === m.id} className="w-full text-left py-2.5">
                <span className="flex items-baseline justify-between gap-3">
                  <span className={`font-plex text-[13px] leading-[17px] ${on === m.id ? "font-semibold underline underline-offset-4" : ""}`}>{m.name}</span>
                  <span className="font-playfair text-[21px] leading-[22px] whitespace-nowrap">{v === null ? "No figure" : m.show(v).replace(" per sq km", "")}</span>
                </span>
                <span className="block relative h-[18px] mt-1.5" aria-hidden>
                  {STATES.map((x) => { const q = m.get(x); return q === null || x === s ? null : <span key={x.name} className="absolute bottom-0 w-px h-[9px]" style={{ left: `${at(q)}%`, background: paint.ink, opacity: 0.45 }} />; })}
                  {v !== null && <span className="absolute bottom-0 w-[5px] h-[18px] -ml-[2px] rounded-full" style={{ left: `${at(v)}%`, background: paint.ramp[2], boxShadow: `0 0 0 2px ${paint.ground}` }} />}
                </span>
                {p !== null && <span className="block font-plex text-[13px] leading-[17px] mt-1" style={{ color: paint.soft }}>{p === 1 ? "Highest" : p === n ? "Lowest" : `${ordinal(p)} highest`} of {n}</span>}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
