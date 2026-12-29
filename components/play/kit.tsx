"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import type { PanelTheme } from "@/components/stage/Panel";
import { PAINTS, type Paint } from "./paint";
import { shareLink, sharePicture } from "./picture";

// Parts shared by the dashboards that readers can play with.

export const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;
export const calm = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// Width of an element in pixels. Starts with a guess, so the server can draw something sensible.
export function useWidth<E extends HTMLElement>(guess: number): [RefObject<E>, number, boolean] {
  const ref = useRef<E>(null);
  const [w, setW] = useState(guess), [ready, setReady] = useState(false);
  useIso(() => {
    const el = ref.current;
    if (!el) return;
    const read = () => { const n = Math.round(el.clientWidth); if (n) setW(n); };
    read();
    setReady(true);
    const o = new ResizeObserver(read);
    o.observe(el);
    return () => o.disconnect();
  }, []);
  return [ref, w, ready];
}

// A number that rolls to its new value.
export function useCount(target: number, ms = 450) {
  const [v, setV] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    if (calm() || !Number.isFinite(target)) { from.current = target; setV(target); return; }
    const a = from.current, t0 = performance.now();
    let id = 0;
    const step = (now: number) => {
      const t = Math.min(1, (now - t0) / ms), x = a + (target - a) * (1 - Math.pow(1 - t, 3));
      from.current = x;
      setV(x);
      if (t < 1) id = requestAnimationFrame(step);
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [target, ms]);
  return v;
}

// A shared view lives after the # sign, so it never reaches a server.
export const readHash = () => { try { return new URLSearchParams(window.location.hash.slice(1)); } catch { return new URLSearchParams(); } };
export const linkWith = (o: Record<string, string>) => `${window.location.origin}${window.location.pathname}#${new URLSearchParams(o).toString()}`;

type Th = Pick<PanelTheme, "ink" | "ground">;
const base = "font-plex text-[15px] leading-5 transition-colors";
// A row of choices where one is on.
export function Segments<K extends string>({ label, items, v, set, th, className = "" }: { label: string; items: [K, ReactNode][]; v: K; set: (k: K) => void; th: Th; className?: string }) {
  return (
    <div role="group" aria-label={label} className={`inline-flex rounded-full p-1 ${className}`} style={{ background: `${th.ink}1f` }}>
      {items.map(([k, t]) => (
        <button key={k} type="button" aria-pressed={v === k} onClick={() => set(k)} className={`${base} rounded-full px-3.5 sm:px-4 min-h-[40px] whitespace-nowrap`} style={v === k ? { background: th.ink, color: th.ground } : { color: th.ink }}>{t}</button>
      ))}
    </div>
  );
}
export function Chip({ on, onClick, th, children, className = "", label }: { on?: boolean; onClick: () => void; th: Th; children: ReactNode; className?: string; label?: string }) {
  return (
    <button type="button" aria-pressed={on} aria-label={label} onClick={onClick} className={`${base} inline-flex items-center gap-2 rounded-full border px-4 min-h-[40px] whitespace-nowrap ${className}`} style={on ? { background: th.ink, color: th.ground, borderColor: th.ink } : { borderColor: `${th.ink}59`, color: th.ink }}>{children}</button>
  );
}
export function Switch({ on, set, th, children }: { on: boolean; set: (v: boolean) => void; th: Th; children: ReactNode }) {
  return (
    <button type="button" role="switch" aria-checked={on} onClick={() => set(!on)} className={`${base} inline-flex items-center gap-3 min-h-[40px] text-left`} style={{ color: th.ink }}>
      <span className="relative w-11 h-6 rounded-full shrink-0 transition-colors" style={{ background: on ? th.ink : `${th.ink}40` }}><span className="absolute top-1 left-1 w-4 h-4 rounded-full transition-transform" style={{ background: th.ground, transform: on ? "translateX(20px)" : undefined }} /></span>
      {children}
    </button>
  );
}
export function Swatches({ v, set, th }: { v: string; set: (id: string) => void; th: Th }) {
  return (
    <div role="group" aria-label="Colours" className="flex flex-wrap gap-2.5">
      {PAINTS.map((p: Paint) => (
        <button key={p.id} type="button" aria-label={p.name} title={p.name} aria-pressed={v === p.id} onClick={() => set(p.id)} className="w-10 h-10 rounded-full overflow-hidden grid grid-cols-3 border-[3px]" style={{ background: p.ground, borderColor: v === p.id ? th.ink : p.ground, boxShadow: `0 0 0 1px ${th.ink}40` }}>
          {[1, 2, 3].map((i) => <span key={i} className="h-full" style={{ background: p.ramp[i] }} />)}
        </button>
      ))}
    </div>
  );
}
export const Label = ({ children, th }: { children: ReactNode; th: { soft: string } }) => <p className="font-plex text-[13px] leading-[18px] font-semibold mb-2" style={{ color: th.soft }}>{children}</p>;

export function Choose({ id, label, v, set, items, th, className = "" }: { id: string; label: string; v: string; set: (v: string) => void; items: [string, string][]; th: Th; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="sr-only">{label}</label>
      <select id={id} value={v} onChange={(e) => set(e.target.value)} className="w-full font-plex text-[16px] leading-5 rounded-[6px] pl-3 pr-8 min-h-[44px] border bg-white text-[#15135c]" style={{ borderColor: `${th.ink}40` }}>
        {items.map(([k, t]) => <option key={k} value={k}>{t}</option>)}
      </select>
    </div>
  );
}

const DOWN = "M12 3v11m0 0 4.500-4.500M12 14 7.500 9.500M4 19h16";
const LINK = "M10 14a4 4 0 0 0 5.700 0l3.300-3.300a4 4 0 0 0-5.700-5.700L12 6.300M14 10a4 4 0 0 0-5.700 0L5 13.300A4 4 0 0 0 10.700 19l1.300-1.300";
export const Glyph = ({ d, className = "w-[18px] h-[18px]" }: { d: string; className?: string }) => <svg viewBox="0 0 24 24" className={`${className} shrink-0`} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>;

// Share the view as a link or as a picture. Left out of the picture itself.
export function Take({ th, name, title, link, extra }: { th: Th; name: string; title: string; link: () => string; extra?: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [say, setSay] = useState(""), [busy, setBusy] = useState(false);
  const tell = (s: string) => { setSay(s); setTimeout(() => setSay(""), 2600); };
  async function picture() {
    const panel = box.current?.closest("section");
    if (!panel || busy) return;
    setBusy(true);
    try { tell(await sharePicture(panel as HTMLElement, name, title)); } catch { tell("This browser cannot make the picture. A screenshot works too."); }
    setBusy(false);
  }
  return (
    <div ref={box} data-nopic className="flex flex-wrap items-center gap-2.5 mt-8">
      {extra}
      <Chip th={th} onClick={async () => tell(await shareLink(link(), title))}><Glyph d={LINK} />Share this view</Chip>
      <Chip th={th} onClick={picture}><Glyph d={DOWN} />{busy ? "Drawing" : "Save as picture"}</Chip>
      <span role="status" className="font-plex text-[15px]" style={{ color: th.ink }}>{say}</span>
    </div>
  );
}
