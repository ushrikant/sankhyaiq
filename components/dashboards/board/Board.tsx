"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { BrandMark } from "@/components/stage/Panel";
import { T, type ThemeName } from "@/components/stage/themes";
import { Chip, Choose, Glyph, Label, Switch, Take, calm, linkWith, readHash, useIso } from "@/components/play/kit";
import { STATES, byName, short } from "@/lib/state-play";
import type { Facts } from "@/lib/board";
import { Face, TILE, TILES, type Size } from "./tiles";

type Item = { id: string; s: Size; c?: ThemeName };
type Saved = { items: Item[]; set: string; state: string; city: string; name: string; opt: Record<string, string> };
const KEY = "sankhyaiq-board-v1", NAMES = Object.keys(T) as ThemeName[];
const it = (s: string): Item[] => s.split(" ").map((x) => { const [id, z = "s"] = x.split("."); return { id, s: z as Size }; });

// Ready-made boards. Each is only a starting point.
const READY: [string, Item[]][] = [
  ["Every morning", it("gold.l dollar silver petrol power poster.l repo.w inflation jobs upi.w world.w")],
  ["My money", it("gold.w pay.l savings.w inflation repo dollar silver power petrol upi.w")],
  ["My place", it("state.l petrol.l power.w eclipse.w day.w people.w")],
  ["India now", it("people.w upi.w world.w jobs phones ev inflation rain isro")],
  ["Curious", it("poster.l eclipse.w tigers isro rain world people.w day.w upi.w")],
];
const SETS: Record<string, { name: string; use: ThemeName[] | null }> = {
  own: { name: "Festival", use: null },
  night: { name: "Night", use: ["storm", "ocean", "plum", "space", "forest", "cobalt"] },
  rain: { name: "Monsoon", use: ["lagoon", "ocean", "sky", "forest", "mint", "cobalt"] },
  mango: { name: "Mango", use: ["marigold", "brick", "sand", "coral", "lime", "petal"] },
  soft: { name: "Soft", use: ["petal", "sky", "sand", "lilac", "mint", "lagoon"] },
};
const START: Saved = { items: READY[0][1], set: "own", state: "Maharashtra", city: "Mumbai", name: "", opt: {} };
const SPAN: Record<Size, string> = { s: "col-span-1", w: "col-span-2", l: "col-span-2 row-span-2" };
const SIZE_NAME: Record<Size, string> = { s: "small", w: "wide", l: "large" };

function tidy(o: Partial<Saved>, cities: string[]): Saved {
  const seen = new Set<string>();
  const items = (Array.isArray(o.items) ? o.items : START.items).filter((x) => x && TILE.has(x.id) && !seen.has(x.id) && seen.add(x.id)).map((x) => { const t = TILE.get(x.id)!; return { id: x.id, s: t.sizes.includes(x.s) ? x.s : t.sizes[0], ...(x.c && NAMES.includes(x.c) ? { c: x.c } : {}) }; });
  const opt: Record<string, string> = {};
  Object.entries(o.opt ?? {}).forEach(([k, v]) => { if (TILE.has(k) && typeof v === "string") opt[k] = v.slice(0, 60); });
  return { items, opt, set: SETS[o.set ?? ""] ? o.set! : "own", state: byName.has(o.state ?? "") ? o.state! : START.state, city: cities.includes(o.city ?? "") ? o.city! : START.city, name: typeof o.name === "string" ? o.name.slice(0, 28) : "" };
}

const GRIP = "M9 5h.01M15 5h.01M9 12h.01M15 12h.01M9 19h.01M15 19h.01", BACK = "M15 5l-7 7 7 7", FWD = "M9 5l7 7-7 7", SIZE = "M4 9V4h5M20 15v5h-5M4 4l6 6M20 20l-6-6", PAINT = "M12 3s7 7.500 7 12a7 7 0 0 1-14 0c0-4.500 7-12 7-12Z", CROSS = "M6 6l12 12M18 6 6 18";

export default function Board({ facts }: { facts: Facts }) {
  const cities = facts.fuel.map((f) => f[0]);
  const [b, setB] = useState<Saved>(START), [ready, setReady] = useState(false), [now, setNow] = useState<Date | null>(null);
  const [edit, setEdit] = useState(false), [open, setOpen] = useState(false), [drag, setDrag] = useState<string | null>(null), [say, setSay] = useState("");
  const put = (p: Partial<Saved>) => setB((x) => ({ ...x, ...p }));

  // A shared link wins over the board saved on this device. It is saved only once the reader changes it.
  const lent = useRef<string | null>(null);
  useEffect(() => {
    setNow(new Date());
    const clock = setInterval(() => setNow(new Date()), 60000);
    const read = () => {
      const h = readHash(), t = h.get("t");
      let old: Partial<Saved> = {};
      try { old = JSON.parse(localStorage.getItem(KEY) ?? "{}"); } catch { /* No saved board */ }
      const next = t ? tidy({ items: t.split("_").map((x) => { const [id, s, c] = x.split("."); return { id, s: s as Size, c: NAMES[+c] }; }), set: h.get("c") ?? "own", state: STATES[+(h.get("s") ?? -1)]?.name, city: h.get("p") ?? "" }, cities) : tidy(old, cities);
      lent.current = t ? JSON.stringify(next) : null;
      setB(next);
    };
    read();
    setReady(true);
    window.addEventListener("hashchange", read);
    return () => { clearInterval(clock); window.removeEventListener("hashchange", read); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!ready || JSON.stringify(b) === lent.current) return;
    try { localStorage.setItem(KEY, JSON.stringify(b)); } catch { /* Private windows cannot save */ }
  }, [b, ready]);

  const themeOf = (x: Item): ThemeName => { const u = SETS[b.set].use; return x.c ?? (u ? u[TILES.findIndex((t) => t.id === x.id) % u.length] : TILE.get(x.id)!.theme); };
  const change = (id: string, p: Partial<Item>) => put({ items: b.items.map((x) => (x.id === id ? { ...x, ...p } : x)) });
  const shift = (id: string, d: number) => { const l = [...b.items], i = l.findIndex((x) => x.id === id), j = i + d; if (j < 0 || j >= l.length) return; [l[i], l[j]] = [l[j], l[i]]; put({ items: l }); setSay(`${TILE.get(id)!.name} is now number ${j + 1} of ${l.length}`); };
  const toggle = (id: string) => put({ items: b.items.some((x) => x.id === id) ? b.items.filter((x) => x.id !== id) : [...b.items, { id, s: TILE.get(id)!.sizes[0] }] });
  const grow = (x: Item) => { const z = TILE.get(x.id)!.sizes, s = z[(z.indexOf(x.s) + 1) % z.length]; change(x.id, { s }); setSay(`${TILE.get(x.id)!.name} is now ${SIZE_NAME[s]}`); };

  // Tiles slide to their new places. The one being dragged follows the finger.
  const grid = useRef<HTMLDivElement>(null), els = useRef(new Map<string, HTMLDivElement>()), spots = useRef(new Map<string, [number, number]>());
  const hand = useRef({ x: 0, y: 0, gx: 0, gy: 0, hold: 0 });
  const follow = (id: string) => { const el = els.current.get(id), g = grid.current; if (!el || !g) return; const r = g.getBoundingClientRect(), h = hand.current; el.style.transform = `translate(${h.x - r.left - h.gx - el.offsetLeft}px, ${h.y - r.top - h.gy - el.offsetTop}px) scale(1.03)`; };
  useIso(() => {
    els.current.forEach((el, id) => {
      const old = spots.current.get(id), next: [number, number] = [el.offsetLeft, el.offsetTop];
      spots.current.set(id, next);
      if (id === drag) return follow(id);
      if (old && ready && !calm() && (old[0] !== next[0] || old[1] !== next[1])) el.animate([{ transform: `translate(${old[0] - next[0]}px, ${old[1] - next[1]}px)` }, { transform: "none" }], { duration: 300, easing: "cubic-bezier(.22,1,.36,1)" });
    });
  }, [b.items, drag, edit]);
  const grab = (id: string) => (e: PointerEvent) => {
    if (e.button) return;
    e.preventDefault();
    const el = els.current.get(id)!, g = grid.current!.getBoundingClientRect();
    hand.current = { x: e.clientX, y: e.clientY, gx: e.clientX - g.left - el.offsetLeft, gy: e.clientY - g.top - el.offsetTop, hold: 0 };
    setDrag(id);
  };
  useEffect(() => {
    if (!drag) return;
    let raf = 0;
    const land = () => {
      const h = hand.current, g = grid.current!.getBoundingClientRect(), x = h.x - g.left, y = h.y - g.top;
      if (performance.now() < h.hold) return;
      const hit = Array.from(els.current).find(([id, el]) => id !== drag && x > el.offsetLeft && x < el.offsetLeft + el.offsetWidth && y > el.offsetTop && y < el.offsetTop + el.offsetHeight);
      if (!hit) return;
      h.hold = performance.now() + 260;
      setB((p) => { const l = [...p.items], i = l.findIndex((q) => q.id === drag), j = l.findIndex((q) => q.id === hit[0]); if (i < 0 || j < 0) return p; const [q] = l.splice(i, 1); l.splice(j, 0, q); return { ...p, items: l }; });
    };
    const tick = () => { const y = hand.current.y; if (y < 90) window.scrollBy(0, -9); else if (y > window.innerHeight - 90) window.scrollBy(0, 9); follow(drag); land(); raf = requestAnimationFrame(tick); };
    const move = (e: globalThis.PointerEvent) => { hand.current.x = e.clientX; hand.current.y = e.clientY; };
    const drop = () => { const el = els.current.get(drag); if (el) { const from = el.style.transform; el.style.transform = ""; if (!calm()) el.animate([{ transform: from }, { transform: "none" }], { duration: 220, easing: "cubic-bezier(.22,1,.36,1)" }); } setDrag(null); };
    raf = requestAnimationFrame(tick);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", drop);
    window.addEventListener("pointercancel", drop);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", drop); window.removeEventListener("pointercancel", drop); };
  }, [drag]);

  const paper = { ink: "#1b1b16", ground: "#fffdf0", soft: "#5c5b50" };
  const link = () => linkWith({ t: b.items.map((x) => [x.id, x.s, ...(x.c ? [NAMES.indexOf(x.c)] : [])].join(".")).join("_"), c: b.set, s: String(STATES.findIndex((s) => s.name === b.state)), p: b.city });
  const full = () => { const el = grid.current?.closest("section"); if (document.fullscreenElement) document.exitFullscreen(); else el?.requestFullscreen?.().catch(() => setSay("This browser cannot go full screen")); };
  const groups = Array.from(new Set(TILES.map((t) => t.group)));

  return (
    <div>
      <div className="rounded-[6px] border border-hair bg-surface p-5 sm:p-7 mb-5 space-y-6">
        <div><Label th={paper}>Start with a ready board</Label><div className="flex gap-2 overflow-x-auto clip-ok -mx-5 px-5 sm:mx-0 sm:px-0 sm:flex-wrap">{READY.map(([n, l]) => <Chip key={n} th={paper} on={b.items.map((x) => x.id + x.s).join() === l.map((x) => x.id + x.s).join()} onClick={() => { put({ items: l }); setSay(`${n} board`); }}>{n}</Chip>)}</div></div>
        <div className="grid grid-cols-2 lg:grid-cols-[1.2fr_1.2fr_1fr_auto] gap-x-4 gap-y-5 items-end">
          <div className="col-span-2 lg:col-span-1"><Label th={paper}>Name your board</Label><input value={b.name} maxLength={28} placeholder="My India" aria-label="Name your board" onChange={(e) => put({ name: e.target.value })} className="w-full font-plex text-[16px] rounded-[6px] px-3 min-h-[44px] border border-[#1b1b1640] bg-white text-[#15135c]" /></div>
          <div><Label th={paper}>My state</Label><Choose id="bd-state" label="My state" v={b.state} set={(v) => put({ state: v })} th={paper} items={STATES.map((s) => [s.name, short(s.name)])} /></div>
          <div><Label th={paper}>My city</Label><Choose id="bd-city" label="My city" v={b.city} set={(v) => put({ city: v })} th={paper} items={[...cities].sort().map((x) => [x, x])} /></div>
          <div className="col-span-2 lg:col-span-1"><Label th={paper}>Colours</Label><div role="group" aria-label="Colours" className="flex gap-2">{Object.entries(SETS).map(([k, s]) => <button key={k} type="button" aria-label={s.name} title={s.name} aria-pressed={b.set === k} onClick={() => put({ set: k, items: b.items.map(({ id, s: z }) => ({ id, s: z })) })} className="w-11 h-11 rounded-full overflow-hidden grid grid-cols-2 border-[3px]" style={{ borderColor: b.set === k ? paper.ink : "#fffdf0", boxShadow: "0 0 0 1px #1b1b1640" }}>{(s.use ?? (["plum", "marigold", "lagoon", "brick"] as ThemeName[])).slice(0, 4).map((n) => <span key={n} style={{ background: T[n].ground }} />)}</button>)}</div></div>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <Chip th={paper} on={open} onClick={() => setOpen(!open)}>{open ? "Close the tile box" : "Add or remove tiles"}</Chip>
          <Switch th={paper} on={edit} set={setEdit}>Move, resize and repaint</Switch>
        </div>
        {open && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-x-6 gap-y-5 border-t border-hair pt-5">
            {groups.map((g) => <div key={g}><Label th={paper}>{g}</Label><ul className="space-y-1.5">{TILES.filter((t) => t.group === g).map((t) => { const on = b.items.some((x) => x.id === t.id); return <li key={t.id}><button type="button" aria-pressed={on} onClick={() => toggle(t.id)} className="w-full flex items-center gap-2.5 min-h-[36px] text-left font-plex text-[15px] leading-5"><span className="w-6 h-6 rounded-[5px] grid place-items-center shrink-0" style={{ background: on ? T[themeOf(b.items.find((x) => x.id === t.id)!)].ground : "transparent", color: on ? T[themeOf(b.items.find((x) => x.id === t.id)!)].ink : undefined, boxShadow: "inset 0 0 0 1px #1b1b1640" }}>{on && <Glyph d="M5 12l5 5 9-10" className="w-4 h-4" />}</span>{t.name}</button></li>; })}</ul></div>)}
          </div>
        )}
        <span role="status" className="sr-only">{say}</span>
      </div>

      <section className="bg-paper [&:fullscreen]:overflow-auto [&:fullscreen]:p-8" aria-label="Your board">
        <div className="flex items-end justify-between gap-4 pt-1 pb-4">
          <h2 className="font-playfair text-[34px] leading-[36px] sm:text-[52px] sm:leading-[54px] tracking-[-1px]">{b.name || "My India"}</h2>
          <BrandMark theme={{ ...T.sand, ink: paper.ink }} />
        </div>
        <div ref={grid} className="relative grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 [grid-auto-flow:dense] [grid-auto-rows:196px] sm:[grid-auto-rows:206px]">
          {b.items.map((x, i) => {
            const t = TILE.get(x.id)!, th = T[themeOf(x)], held = drag === x.id;
            const btn = "w-10 h-10 grid place-items-center rounded-full disabled:opacity-30", bs = { background: th.ink, color: th.ground };
            return (
              <div key={x.id} ref={(n) => { if (n) els.current.set(x.id, n); else els.current.delete(x.id); }} className={`relative rounded-[6px] ${SPAN[x.s]} ${held ? "z-30 shadow-[0_18px_50px_rgba(11,13,46,0.4)]" : ""}`} style={{ background: th.ground, color: th.ink, transition: "background-color .4s" }}>
                <div className="absolute inset-0" style={edit ? { opacity: 0.4, pointerEvents: "none" } : undefined}><Face tile={t} c={{ f: facts, size: x.s, th, state: b.state, city: b.city, now, opt: b.opt[x.id] ?? "", setOpt: (v) => setB((p) => ({ ...p, opt: { ...p.opt, [x.id]: v } })) }} /></div>
                {edit && (
                  <div data-nopic className="absolute inset-0 cursor-grab active:cursor-grabbing select-none" onPointerDown={(e) => { if (e.pointerType === "mouse" && e.target === e.currentTarget) grab(x.id)(e); }}>
                    <button type="button" aria-label={`Drag ${t.name}`} onPointerDown={grab(x.id)} className={`${btn} absolute top-2 left-2 cursor-grab`} style={{ ...bs, touchAction: "none" }}><Glyph d={GRIP} /></button>
                    <button type="button" aria-label={`Remove ${t.name}`} onClick={() => toggle(x.id)} className={`${btn} absolute top-2 right-2`} style={bs}><Glyph d={CROSS} /></button>
                    <div className="absolute bottom-2 inset-x-2 flex flex-wrap justify-between gap-1 pointer-events-none [&>*]:pointer-events-auto">
                      <button type="button" aria-label={`Move ${t.name} earlier`} disabled={!i} onClick={() => shift(x.id, -1)} className={`${btn} !w-9 !h-9`} style={bs}><Glyph d={BACK} /></button>
                      <button type="button" aria-label={`Change the size of ${t.name}`} disabled={t.sizes.length < 2} onClick={() => grow(x)} className={`${btn} !w-9 !h-9`} style={bs}><Glyph d={SIZE} /></button>
                      <button type="button" aria-label={`Change the colour of ${t.name}`} onClick={() => change(x.id, { c: NAMES[(NAMES.indexOf(themeOf(x)) + 1) % NAMES.length] })} className={`${btn} !w-9 !h-9`} style={bs}><Glyph d={PAINT} /></button>
                      <button type="button" aria-label={`Move ${t.name} later`} disabled={i === b.items.length - 1} onClick={() => shift(x.id, 1)} className={`${btn} !w-9 !h-9`} style={bs}><Glyph d={FWD} /></button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        {!b.items.length && <p className="font-plex text-[16px] py-16 text-center text-muted">Your board is empty. Open the tile box above and pick a few.</p>}
        <Take th={paper} name="my-india-board" title={`${b.name || "My India"} | SankhyaIQ`} link={link} extra={<Chip th={paper} onClick={full}>Full screen</Chip>} />
      </section>
      <p className="font-plex text-[15px] leading-6 text-muted mt-6 max-w-[78ch]">Your board is saved in this browser only. A shared link carries the tiles, colours, state and city. It leaves out the board name, your pay and your own dates. Gold, silver and the rupee refresh several times a day.</p>
    </div>
  );
}
