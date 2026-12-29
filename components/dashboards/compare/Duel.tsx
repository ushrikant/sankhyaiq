"use client";

import { useEffect, useRef, useState } from "react";
import Panel from "@/components/stage/Panel";
import { T } from "@/components/stage/themes";
import { fmt } from "@/components/stage/kit";
import { Chip, Choose, Take, linkWith, readHash, useWidth } from "@/components/play/kit";
import { MAPNOTE, MEASURES, STATES, byName, short, type MeasureId, type S } from "@/lib/state-play";
import { Outline } from "./Card";
import { boxOf } from "./geo";

const TH = T.marigold, LEFT = "#15135c", RIGHT = "#c21530";
const times = (r: number) => `${fmt(r, r < 9.95 ? 1 : 0)} times`;
const SAY: Record<MeasureId, (a: string, b: string, x: string) => string> = {
  income: (a, b, x) => `Income per person in ${a} is ${x} that of ${b}`,
  bill: (a, b, x) => `300 units cost ${x} as much in ${a} as in ${b}`,
  days: (a, b, x) => `The power bill takes ${x} as many days of income in ${a} as in ${b}`,
  people: (a, b, x) => `${a} has ${x} the people of ${b}`,
  dens: (a, b, x) => `${a} is ${x} as crowded as ${b}`,
  grow: (a, b, x) => `${a} has grown ${x} as much as ${b} since 2011`,
  area: (a, b, x) => `${a} is ${x} the size of ${b}`,
};

export default function Duel({ paired }: { paired?: string }) {
  const [a, setA] = useState("Maharashtra"), [b, setB] = useState("Tamil Nadu"), [lead, setLead] = useState<MeasureId | "">("");
  const box = useRef<HTMLDivElement>(null);
  const [stage, W] = useWidth<HTMLDivElement>(560);
  useEffect(() => {
    const read = () => {
      const h = readHash(), x = h.get("a"), y = h.get("b"), l = h.get("l");
      if (!x || !y || !byName.has(x) || !byName.has(y)) return;
      setA(x); setB(y); setLead(MEASURES.some((m) => m.id === l) ? (l as MeasureId) : "");
      setTimeout(() => box.current?.scrollIntoView({ block: "start" }), 60);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);
  // The state picked on the map above becomes the one on the left.
  useEffect(() => { if (paired && paired !== b) { setA(paired); setLead(""); } }, [paired]); // eslint-disable-line react-hooks/exhaustive-deps

  const A = byName.get(a)!, B = byName.get(b)!;
  const rows = MEASURES.map((m) => { const x = m.get(A), y = m.get(B); return { m, x, y, r: x === null || y === null ? null : x / y }; });
  const far = (r: number | null) => (r === null ? -1 : Math.abs(Math.log(r)));
  const best = rows.find((r) => r.m.id === lead && r.r !== null) ?? rows.reduce((p, q) => (far(q.r) > far(p.r) ? q : p));
  const near = best.r === null || Math.max(best.r, 1 / best.r) < 1.05;
  const title = a === b ? "Pick two different states" : near ? `${short(a)} and ${short(b)} are close on ${best.m.name.toLowerCase()}` : best.r! > 1 ? SAY[best.m.id](short(a), short(b), times(best.r!)) : SAY[best.m.id](short(b), short(a), times(1 / best.r!));

  const ba = boxOf(a), bb = boxOf(b), half = W / 2 - 14, tall = W < 520 ? 190 : 300;
  const k = Math.min(half / (Math.max(ba.w, bb.w) * 1.08), tall / (Math.max(ba.h, bb.h) * 1.08), 9);
  const any = () => { const p = STATES.filter((s) => !s.ut), i = Math.floor(Math.random() * p.length); let j = Math.floor(Math.random() * (p.length - 1)); if (j >= i) j++; setA(p[i].name); setB(p[j].name); setLead(""); };
  const cell = (s: S, c: string, name: string, right?: boolean) => (
    <div className={`flex flex-col ${right ? "items-end text-right" : "items-start"}`}>
      <div className="grid place-items-center w-full" style={{ height: tall }}><Outline name={name} fill={c} scale={k} /></div>
      <p className="font-playfair text-[30px] leading-[31px] sm:text-[42px] sm:leading-[42px] tracking-[-0.6px] mt-3 text-balance" style={{ color: c }}>{short(s.name)}</p>
    </div>
  );
  return (
    <div ref={box} className="lg:col-span-12 scroll-mt-4">
      <Panel theme={TH} headClass="max-w-[60ch]" deckClass="max-w-[90ch]" title={title} deck="Two states drawn to the same scale. On each rope the knot moves towards the larger number. Tap a rope to make it the headline." source={`${Array.from(new Set(MEASURES.map((m) => m.src.split(". ")).flat())).join(". ")}. ${MAPNOTE}`} note="Larger does not mean better.">
        <div data-nopic className="grid grid-cols-2 sm:grid-cols-[1fr_auto_1fr] gap-3 items-center mb-6">
          <Choose id="duel-a" label="First state" v={a} set={(v) => { setA(v); setLead(""); }} th={TH} items={STATES.map((x) => [x.name, short(x.name)])} />
          <div className="order-last sm:order-none col-span-2 sm:col-span-1 flex gap-2 justify-center"><Chip th={TH} onClick={() => { setA(b); setB(a); }}>Swap</Chip><Chip th={TH} onClick={any}>Any two states</Chip></div>
          <Choose id="duel-b" label="Second state" v={b} set={(v) => { setB(v); setLead(""); }} th={TH} items={STATES.map((x) => [x.name, short(x.name)])} />
        </div>
        <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-x-14 gap-y-8 items-center">
          <div ref={stage} className="grid grid-cols-2 gap-7">{cell(A, LEFT, a)}{cell(B, RIGHT, b, true)}</div>
          <ul>
            {rows.map(({ m, x, y, r }) => {
              const pull = r === null ? 0 : Math.max(-1, Math.min(1, Math.log2(r) / 5)), at = 50 - pull * 44, c = r === null || Math.max(r, 1 / r) < 1.05 ? "#43300a" : r > 1 ? LEFT : RIGHT;
              const v = (n: number | null) => (n === null ? "No figure" : m.show(n).replace(/ per sq km| sq km/, ""));
              return (
                <li key={m.id} className="border-t border-[#1a155033]">
                  <button type="button" onClick={() => setLead(m.id)} aria-pressed={best.m.id === m.id} disabled={r === null} className="w-full py-3 text-left">
                    <span className="flex justify-between items-baseline gap-3">
                      <span className="font-playfair text-[23px] leading-[24px] sm:text-[27px] whitespace-nowrap" style={{ color: LEFT }}>{v(x)}</span>
                      <span className={`font-plex text-[13px] leading-[16px] text-center ${best.m.id === m.id ? "font-semibold underline underline-offset-4" : ""}`}>{m.name}</span>
                      <span className="font-playfair text-[23px] leading-[24px] sm:text-[27px] whitespace-nowrap" style={{ color: RIGHT }}>{v(y)}</span>
                    </span>
                    <span className="block relative h-[30px] mt-1.5" aria-hidden>
                      <span className="absolute inset-x-0 top-[13px] h-[4px] rounded-full" style={{ background: `linear-gradient(90deg, ${LEFT} ${at}%, ${RIGHT} ${at}%)`, transition: "background .5s" }} />
                      <span className="absolute left-1/2 top-[5px] w-px h-[20px] bg-[#1a1550]" />
                      <span className="absolute top-[4px] h-[22px] min-w-[22px] px-2.5 -translate-x-1/2 rounded-full font-plex text-[13px] leading-[22px] text-white whitespace-nowrap text-center" style={{ left: `${at}%`, background: c, transition: "left .6s cubic-bezier(.22,1,.36,1), background .4s" }}>{r === null ? "" : Math.max(r, 1 / r) < 1.05 ? "Even" : times(Math.max(r, 1 / r))}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
        <Take th={TH} name={`sankhyaiq-${a}-and-${b}`.toLowerCase().replace(/\s+/g, "-")} title={`${title} | SankhyaIQ`} link={() => linkWith({ a, b, ...(lead ? { l: lead } : {}) })} />
      </Panel>
    </div>
  );
}
