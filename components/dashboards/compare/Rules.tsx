"use client";

import { useEffect, useId, useRef, useState } from "react";
import Panel from "@/components/stage/Panel";
import { T } from "@/components/stage/themes";
import { fmt } from "@/components/stage/kit";
import { Chip, Label, Switch, Take, linkWith, readHash } from "@/components/play/kit";
import { STATES, measure, score, short, type MeasureId, type Wishes } from "@/lib/state-play";
import { Outline } from "./Card";

const TH = T.forest, IDS: MeasureId[] = ["income", "bill", "dens", "area", "grow"];
const SETS: [string, Wishes][] = [
  ["Earn more, pay less", { income: 3, bill: -3 }],
  ["Room to breathe", { dens: -3, area: 1, bill: -1 }],
  ["Big and busy", { dens: 2, area: 2, grow: 3 }],
];
const HOW = ["", "a little", "", "a lot"];

function Wish({ id, v, set }: { id: MeasureId; v: number; set: (n: number) => void }) {
  const uid = useId(), m = measure(id), n = Math.abs(v), say = v === 0 ? "Ignored" : `${v < 0 ? m.low : m.high}${HOW[n] ? `, ${HOW[n]}` : ""}`;
  return (
    <div>
      <div className="flex justify-between items-baseline gap-3"><label htmlFor={uid} className="font-plex text-[15px] font-semibold">{m.name}</label><output htmlFor={uid} className="font-plex text-[13px]" style={{ color: v ? "#ea580c" : TH.soft }}>{say}</output></div>
      <div className="relative">
        <span className="absolute left-1/2 top-[6px] w-px h-5 bg-white/60" aria-hidden />
        <input id={uid} type="range" min={-3} max={3} step={1} value={v} aria-valuetext={say} onChange={(e) => set(+e.target.value)} className="relative w-full h-8 cursor-pointer" style={{ accentColor: "#ea580c" }} />
      </div>
      <div className="flex justify-between font-plex text-[13px] leading-4" style={{ color: TH.soft }}><span>{m.low}</span><span>{m.high}</span></div>
    </div>
  );
}

export default function Rules() {
  const [w, setW] = useState<Wishes>({ income: 2, bill: -2, dens: -1 }), [uts, setUts] = useState(false), [me, setMe] = useState("");
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const read = () => {
      const h = readHash(), r = h.get("r");
      if (!r) return;
      const next: Wishes = {};
      r.split("_").forEach((x) => { const [k, v] = x.split("."); if (IDS.includes(k as MeasureId)) next[k as MeasureId] = Math.max(-3, Math.min(3, Math.round(+v) || 0)); });
      setW(next); setUts(h.get("u") === "1");
      setTimeout(() => box.current?.scrollIntoView({ block: "start" }), 60);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);
  const list = STATES.filter((s) => uts || !s.ut), { rows, left } = score(w, list), none = !IDS.some((k) => w[k]);
  const top = rows.slice(0, 3), stand = [1, 0, 2], tall = [176, 136, 112], tone = ["#ea580c", "#0b8f63", "#f8b48a"];
  const asked = IDS.filter((k) => w[k]).map((k) => (w[k]! < 0 ? measure(k).low : measure(k).high).toLowerCase());
  return (
    <div ref={box} className="lg:col-span-12 scroll-mt-4">
      <Panel theme={TH} headClass="max-w-[60ch]" deckClass="max-w-[90ch]" title={none ? "Move a slider to set your first rule" : `By these rules, ${short(rows[0].s.name)} comes first`} deck={none ? "There is no official best state. It depends on what you care about." : `What counts here: ${asked.length > 1 ? `${asked.slice(0, -1).join(", ")} and ${asked[asked.length - 1]}` : asked[0]}. Change the rules and the order changes.`} source="Same figures as the panels above. Scored by SankhyaIQ." note={`This is not an official ranking. On each rule a state scores 100 if it beats every other state and 0 if it beats none. The total is the average, with stronger rules counting more.${left.length && !none ? ` Left out because a figure is missing: ${left.map((s) => short(s.name)).join(", ")}.` : ""}`}>
        <div data-pic-cols="minmax(0,1fr)" className="grid lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] gap-x-14 gap-y-10">
          <div data-nopic className="space-y-5">
            <div><Label th={TH}>Start with a set of rules</Label><div className="flex flex-wrap gap-2">{SETS.map(([n, s]) => <Chip key={n} th={TH} on={IDS.every((k) => (w[k] ?? 0) === (s[k] ?? 0))} onClick={() => setW(s)}>{n}</Chip>)}</div></div>
            {IDS.map((k) => <Wish key={k} id={k} v={w[k] ?? 0} set={(n) => setW({ ...w, [k]: n })} />)}
            <Switch th={TH} on={uts} set={setUts}>Include union territories</Switch>
          </div>
          <div style={{ opacity: none ? 0.25 : 1, transition: "opacity .3s" }}>
            <div className="flex items-end justify-center gap-2 sm:gap-4" aria-hidden>
              {stand.map((p) => top[p] && (
                <div key={p} className="flex-1 max-w-[210px] flex flex-col items-center">
                  <div className="h-[84px] sm:h-[120px] w-full grid place-items-end justify-center"><Outline key={top[p].s.name} name={top[p].s.name} fill="#ffffff" className="anim-pop max-w-full h-[80px] sm:h-[114px]" /></div>
                  <div className="w-full mt-2 rounded-t-[6px] px-2 pt-3 text-center text-[#12263f]" style={{ height: tall[p], background: tone[p] }}><p className="font-playfair text-[44px] sm:text-[58px] leading-[0.9]">{p + 1}</p><p className="font-plex text-[13px] sm:text-[15px] leading-[17px] sm:leading-[19px] font-semibold mt-1.5 text-balance">{short(top[p].s.name)}</p></div>
                </div>
              ))}
            </div>
            <ol className="mt-7 sm:columns-2 xl:columns-3 gap-8">
              {rows.map((r, i) => (
                <li key={r.s.name} className="break-inside-avoid"><button type="button" onClick={() => setMe(me === r.s.name ? "" : r.s.name)} aria-pressed={me === r.s.name} className="w-full grid grid-cols-[30px_minmax(0,1fr)_34px] items-center gap-2 py-[5px] px-1.5 -mx-1.5 rounded-[6px] text-left" style={{ background: me === r.s.name ? "#ffffff2e" : undefined }}>
                  <span className="font-playfair text-[20px] leading-none">{i + 1}</span>
                  <span className="min-w-0"><span className="block font-plex text-[14px] leading-[17px]">{short(r.s.name)}</span><span className="block h-[5px] rounded-full mt-1" style={{ width: `${Math.max(2, r.score)}%`, background: i < 3 ? tone[i] : "#8fd0b7", transition: "width .5s cubic-bezier(.22,1,.36,1)" }} /></span>
                  <span className="font-plex text-[13px] tabular-nums text-right" style={{ color: TH.soft }}>{fmt(r.score)}</span>
                </button></li>
              ))}
            </ol>
          </div>
        </div>
        <Take th={TH} name="sankhyaiq-my-state-ranking" title={none ? "Set your own rules and rank the states" : `By my rules, ${short(rows[0].s.name)} comes first | SankhyaIQ`} link={() => linkWith({ r: IDS.filter((k) => w[k]).map((k) => `${k}.${w[k]}`).join("_") || "none", ...(uts ? { u: "1" } : {}) })} extra={<span data-nopic><Chip th={TH} onClick={() => setW({})}>Clear the rules</Chip></span>} />
      </Panel>
    </div>
  );
}
