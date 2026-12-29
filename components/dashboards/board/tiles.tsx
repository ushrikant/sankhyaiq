"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, type ReactNode } from "react";
import type { PanelTheme } from "@/components/stage/Panel";
import type { TileColour } from "@/components/stage/themes";
import { MONTH, fmt, line, mLong, ordinal, r2, rnd } from "@/components/stage/kit";
import { PAY, rank } from "@/lib/pay";
import { MEASURES, byName, measure, place, short } from "@/lib/state-play";
import type { Facts } from "@/lib/board";

const Outline = dynamic(() => import("@/components/dashboards/compare/Card").then((m) => m.Outline), { ssr: false });

// s is one square, w is two wide and l is two by two.
export type Size = "s" | "w" | "l";
export type Ctx = { f: Facts; size: Size; th: PanelTheme; state: string; city: string; now: Date | null; opt: string; setOpt: (v: string) => void };
type Face = { label: string; big: ReactNode; sub?: ReactNode; art?: ReactNode; more?: ReactNode; src: string; tight?: boolean; brief?: string /* Source line for a small tile */ };
export type Tile = { id: string; name: string; group: string; theme: TileColour; sizes: Size[]; face: (c: Ctx) => Face };

const rs = (n: number, d = 0) => `Rs ${fmt(n, d)}`;
const day = (iso: string) => `${+iso.slice(8, 10)} ${MONTH[+iso.slice(5, 7) - 1]} ${iso.slice(0, 4)}`;
// Whole days from today in India to a date.
const daysTo = (iso: string, now: Date) => { const t = new Date(now.getTime() + 5.5 * 36e5).toISOString().slice(0, 10); return Math.round((Date.parse(iso) - Date.parse(t)) / 864e5); };
const inDays = (n: number) => (n === 0 ? "Today" : n === 1 ? "Tomorrow" : `In ${fmt(n)} days`);

function Pills({ c, items, label }: { c: Ctx; items: [string, string][]; label: string }) {
  const v = c.opt || items[0][0];
  return <div role="group" aria-label={label} className="flex flex-wrap gap-1.5">{items.map(([k, t]) => <button key={k} type="button" aria-pressed={v === k} onClick={() => c.setOpt(k)} className="font-plex text-[13px] leading-4 rounded-full px-3 min-h-[34px] border" style={v === k ? { background: c.th.ink, color: c.th.ground, borderColor: c.th.ink } : { borderColor: `${c.th.ink}59` }}>{t}</button>)}</div>;
}
// Art sits in the lower right corner and grows with the tile.
const Art = ({ box, children }: { box: string; children: ReactNode }) => <svg viewBox={box} className="w-full h-full" preserveAspectRatio="xMaxYMax meet" aria-hidden>{children}</svg>;
const Spark = ({ pts, c, fill, lo, hi }: { pts: number[]; c: string; fill: string; lo: number; hi: number }) => {
  const p = pts.map((v, i) => [r2((i / (pts.length - 1)) * 100), r2(100 - ((v - lo) / (hi - lo)) * 100)] as [number, number]);
  return <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-x-0 bottom-[42px] w-full h-[26%]" aria-hidden><path d={`${line(p)}L100,100L0,100Z`} fill={fill} /><path d={line(p)} fill="none" stroke={c} strokeWidth={3} vectorEffect="non-scaling-stroke" strokeLinejoin="round" /></svg>;
};

// eslint-disable-next-line @next/next/no-img-element
const Poster = ({ src }: { src: string }) => <img src={src} alt="" className="absolute right-0 bottom-0 max-w-full max-h-full rounded-[4px]" />;

// Counts from the moment the page opens.
function Ticker({ start, per, digits = 0, unit = 1 }: { start: (now: number) => number; per: number; digits?: number; unit?: number }) {
  const el = useRef<HTMLSpanElement>(null), f = useRef(start);
  useEffect(() => {
    const t0 = Date.now(), a = f.current(t0), put = () => { if (el.current) el.current.textContent = fmt((a + ((Date.now() - t0) / 1000) * per) / unit, digits); };
    put();
    const id = setInterval(put, 100);
    return () => clearInterval(id);
  }, [per, digits, unit]);
  return <span ref={el}>0</span>;
}
function Money({ c }: { c: Ctx }) {
  const n = +(c.opt || 30000);
  return <input type="range" aria-label="Pay in a month" min={5000} max={100000} step={1000} value={n} onChange={(e) => c.setOpt(e.target.value)} className="w-full h-9 cursor-pointer" style={{ accentColor: c.th.mark[1] }} />;
}
function When({ c }: { c: Ctx }) {
  const [d = "", ...rest] = c.opt.split("~"), n = rest.join("~"), box = "font-plex text-[16px] sm:text-[14px] rounded-[6px] px-2.5 min-h-[36px] bg-white text-[#12263f] min-w-0";
  return (
    <div className="flex flex-wrap gap-2">
      <input aria-label="Name of the day" placeholder="Name it" maxLength={24} value={n} onChange={(e) => c.setOpt(`${d}~${e.target.value}`)} className={`${box} flex-1 basis-24`} />
      <input aria-label="Date" type="date" value={d} onChange={(e) => c.setOpt(`${e.target.value}~${n}`)} className={`${box} flex-1 basis-32`} />
    </div>
  );
}

const XAUS = "xaus.com, European Central Bank rate";
const priced = (f: Facts) => `Estimate with import duty and GST, ${day(new Date(Date.parse(f.rates.asOf) + 5.5 * 36e5).toISOString())}`;
const G = (y: number, x: number, m: string[]) => <g key={`${x}${y}`} transform={`translate(${x} ${y})`}><path d="M12 0H78L90 36H0Z" fill={m[1]} /><path d="M17 4H73L82 32H8Z" fill={m[0]} /></g>;

export const TILES: Tile[] = [
  { id: "gold", name: "Gold today", group: "Money", theme: "navy", sizes: ["s", "w", "l"], face: (c) => {
    const g = c.f.rates.goldGram * c.f.tax, [n, t] = ({ "10": [10, "10 grams"], "1": [1, "1 gram"], tola: [11.6638, "1 tola"] } as Record<string, [number, string]>)[c.opt || "10"];
    return { label: `Gold, 24 carat, ${t}`, big: rs(Math.round(g * n)), sub: c.size === "s" ? undefined : `22 carat: ${rs(Math.round(g * n * 0.916))}`, more: c.size !== "s" && <Pills c={c} label="Weight" items={[["10", "10 g"], ["1", "1 g"], ["tola", "Tola"]]} />, art: <Art box="0 0 200 124">{[[84, 5], [84, 102], [44, 54], [4, 54]].slice(0, c.size === "l" ? 4 : 3).map(([y, x]) => G(y, x, ["#f2853f", "#f2853f"]))}</Art>, src: `${priced(c.f)}. ${XAUS}`, brief: priced(c.f).replace("import ", "") };
  } },
  { id: "silver", name: "Silver today", group: "Money", theme: "light", sizes: ["s", "w"], face: (c) => {
    const g = (c.f.rates.silverKg / 1000) * c.f.tax, [n, t] = ({ "1000": [1000, "1 kg"], "100": [100, "100 grams"], "10": [10, "10 grams"] } as Record<string, [number, string]>)[c.opt || "1000"];
    return { label: `Silver, ${t}`, big: rs(Math.round(g * n)), more: c.size === "w" && <Pills c={c} label="Weight" items={[["1000", "1 kg"], ["100", "100 g"], ["10", "10 g"]]} />, art: <Art box="0 0 130 120">{[0, 1, 2, 3, 4].map((i) => <g key={i}><rect x={62} y={98 - i * 19} width={64} height={17} rx={8} fill={i % 2 ? "#ffffff" : "#5f8ee6"} /></g>)}<circle cx={36} cy={88} r={30} fill="#5f8ee6" /><circle cx={36} cy={88} r={23} fill="#ffffff" /></Art>, src: `${priced(c.f)}. ${XAUS}`, brief: priced(c.f).replace("import ", "") };
  } },
  { id: "dollar", name: "Rupee and dollar", group: "Money", theme: "light", sizes: ["s", "w"], face: (c) => {
    const n = +(c.opt || 1);
    return { label: n === 1 ? "One US dollar" : `${fmt(n)} US dollars`, big: rs(c.f.rates.usdInr * n, n === 1 ? 2 : 0), more: c.size === "w" && <Pills c={c} label="Dollars" items={[["1", "$1"], ["100", "$100"], ["1000", "$1,000"]]} />, art: <Art box="0 0 150 110">{[0, 1, 2].map((i) => <g key={i} transform={`translate(${10 + i * 7} ${42 - i * 15})`}><rect width={122} height={62} rx={6} fill={c.th.mark[0]} /><rect x={6} y={6} width={110} height={50} rx={3} fill="#47ad8a" /><circle cx={61} cy={31} r={15} fill={c.th.mark[0]} /></g>)}</Art>, src: `European Central Bank rate for ${day(c.f.rates.usdDate)}`, brief: "European Central Bank" };
  } },
  { id: "petrol", name: "Petrol in my city", group: "My place", theme: "light", sizes: ["s", "w", "l"], face: (c) => {
    const [, p, d] = c.f.fuel.find((x) => x[0] === c.city)!, top = Math.max(...c.f.fuel.map((x) => x[1]));
    return { label: `Petrol in ${c.city}, a litre`, big: rs(p, 2), sub: `Diesel ${rs(d, 2)}`, art: c.size === "l" ? undefined : <Art box="0 0 80 110"><path d="M40 4C40 4 6 46 6 70a34 34 0 0 0 68 0C74 46 40 4 40 4Z" fill={`${c.th.ink}33`} /><clipPath id="bd-drop"><rect x={0} y={r2(104 - (p / 120) * 100)} width={80} height={110} /></clipPath><path d="M40 4C40 4 6 46 6 70a34 34 0 0 0 68 0C74 46 40 4 40 4Z" fill={c.th.mark[0]} clipPath="url(#bd-drop)" /></Art>, more: c.size === "l" && <ul className="space-y-[5px]">{c.f.fuel.map(([n, v]) => <li key={n} className="grid grid-cols-[82px_1fr_52px] gap-2 items-center font-plex text-[13px] leading-4"><span className={n === c.city ? "font-semibold" : ""}>{n}</span><span className="h-2.5 rounded-full" style={{ width: `${(v / top) * 100}%`, background: n === c.city ? c.th.mark[0] : `${c.th.ink}59` }} /><span className="text-right tabular-nums">{fmt(v, 2)}</span></li>)}</ul>, src: `Newstrack and HDFC Sky, ${c.f.fuelDate}` };
  } },
  { id: "power", name: "Power bill in my state", group: "My place", theme: "light", sizes: ["s", "w"], face: (c) => {
    const s = byName.get(c.state)!, m = measure("bill"), p = place(m, s)!;
    return { label: `300 units in ${short(c.state)}`, big: rs(m.get(s)!), sub: p === 1 ? "The costliest of 36" : p === 36 ? "The cheapest of 36" : `${ordinal(p)} costliest of 36`, art: <Art box="0 0 110 130"><circle cx={55} cy={58} r={54} fill="#f2853f" opacity={0.28} /><circle cx={55} cy={58} r={40} fill="#f2853f" opacity={0.45} /><path d="M55 26a32 32 0 0 0-19 58c5 4 7 9 7 15h24c0-6 2-11 7-15a32 32 0 0 0-19-58Z" fill="#ffffff" /><path d="M46 62l5 12 4-10 4 10 5-12M51 74v25M59 74v25" fill="none" stroke="#f2853f" strokeWidth={2.5} /><rect x={43} y={102} width={24} height={7} rx={3} fill="#5f8ee6" /><rect x={45} y={112} width={20} height={7} rx={3} fill="#5f8ee6" /></Art>, src: "Central Electricity Authority, 31 March 2026, before subsidy", brief: "CEA, 31 March 2026, before subsidy" };
  } },
  { id: "state", name: "My state", group: "My place", theme: "light", sizes: ["w", "l"], face: (c) => {
    const s = byName.get(c.state)!, show = c.size === "l" ? MEASURES : MEASURES.filter((m) => ["people", "income", "grow"].includes(m.id));
    return { label: s.ut ? "My union territory" : "My state", big: short(c.state), tight: true, more: <ul className="max-w-[58%]">{show.map((m) => { const v = m.get(s), p = place(m, s); return <li key={m.id} className="border-t py-[5px] font-plex text-[13px] leading-[17px]" style={{ borderColor: `${c.th.ink}33` }}><b className="font-semibold">{v === null ? "No figure" : m.show(v)}</b> {m.name.toLowerCase()}{p && c.size === "l" ? `, ${ordinal(p)}` : ""}</li>; })}</ul>, art: <Outline name={c.state} fill={c.th.mark[0]} className="w-full h-full" />, src: "Government projections for 2026, RBI and NSO for 2024-25" };
  } },
  { id: "inflation", name: "Inflation", group: "Money", theme: "light", sizes: ["s", "w"], face: (c) => { const p = c.f.inflation, [m, v] = p[p.length - 1]; return { label: `Prices rose, ${mLong(m)}`, big: `${fmt(v, 2)}%`, sub: `RBI aims for 4%, within 2 to 6%`, art: <Spark pts={p.map((x) => x[1])} lo={0} hi={7} c={c.th.ink} fill={`${c.th.ink}2e`} />, src: "MoSPI, last 13 months" }; } },
  { id: "repo", name: "RBI repo rate", group: "Money", theme: "light", sizes: ["s", "w"], face: (c) => { const r = c.f.repo, n = c.now ? daysTo(r.next, c.now) : null; return { label: "RBI repo rate", big: `${fmt(r.rate, 2)}%`, sub: c.size === "s" && n !== null && n >= 0 ? `Next ${inDays(n).toLowerCase()}` : n === null ? `Next decision ${day(r.next)}` : n >= 0 ? `Next decision: ${inDays(n).toLowerCase()}` : `A decision was due on ${day(r.next)}`, art: <Art box="0 0 130 100">{r.steps.map((v, i) => <rect key={i} x={i * 16 + 4} y={100 - (v - 4) * 34} width={13} height={(v - 4) * 34} rx={2} fill={i === r.steps.length - 1 ? c.th.mark[0] : `${c.th.ink}66`} />)}</Art>, src: `RBI. Bars show the last ${r.steps.length} changes and start at 4%`, brief: `RBI. Last ${r.steps.length} changes, bars start at 4%` }; } },
  { id: "savings", name: "What savings earn", group: "Money", theme: "light", sizes: ["s", "w"], face: (c) => { const i = Math.min(+(c.opt || 5), c.f.schemes.length - 1), [n, r] = c.f.schemes[i]; return { label: `Rs 1 lakh for a year in ${n === "Public Provident Fund" ? "PPF" : n}`, big: `+${rs(r * 1000)}`, sub: `${fmt(r, 1)}% a year`, more: c.size === "w" && <Pills c={{ ...c, opt: String(i) }} label="Scheme" items={[["5", "PPF"], ["0", "Sukanya"], ["1", "Senior"], ["2", "NSC"]]} />, art: <Art box="0 0 100 120"><path d="M14 44H86V104Q86 116 74 116H26Q14 116 14 104Z" fill="#ffffff" opacity={0.75} /><rect x={8} y={34} width={84} height={12} rx={4} fill={c.th.ink} />{[[32, 100], [52, 102], [70, 99], [42, 84], [62, 85], [52, 69]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={10} fill="#f2853f" stroke="#f2853f" strokeWidth={2} />)}<path d="M50 34C50 20 50 12 50 2M50 20C38 20 32 12 31 4C42 4 49 10 50 20ZM50 14C60 14 66 8 67 1C57 1 51 6 50 14Z" stroke="#47ad8a" strokeWidth={3} fill="#47ad8a" /></Art>, src: `Ministry of Finance rates, ${c.f.schemesFor}` }; } },
  { id: "pay", name: "Where my pay ranks", group: "Personal", theme: "light", sizes: ["w", "l"], face: (c) => { const n = +(c.opt || 30000), q = rank(n, PAY.all.all), p = Math.round(q.pct); return { label: `${rs(n)} a month`, big: q.edge === "high" ? "Top 10 in 100" : q.edge === "low" ? "Lowest 10 in 100" : `Above ${p} in 100`, sub: "salaried people in India", more: <><Money c={c} />{c.size === "l" && <div className="grid grid-cols-[repeat(20,1fr)] gap-[3px] mt-3" aria-hidden>{Array.from({ length: 100 }, (_, i) => <span key={i} className="aspect-square rounded-full" style={{ background: i < p ? c.th.mark[0] : i === p ? c.th.mark[1] : "#ffffff" }} />)}</div>}</>, src: "PLFS 2025. Ranks between survey points are estimates" }; } },
  { id: "day", name: "Count down to my day", group: "Personal", theme: "light", sizes: ["w"], face: (c) => { const [d = "", ...x] = c.opt.split("~"), n = d && c.now ? daysTo(d, c.now) : null; return { label: x.join("~") || "A day you are waiting for", big: n === null || Number.isNaN(n) ? "Pick a date" : n < 0 ? `${fmt(-n)} days ago` : inDays(n), more: <When c={c} />, src: "Stays on this device" }; } },
  { id: "upi", name: "UPI ticker", group: "India now", theme: "blue", sizes: ["w", "s"], face: (c) => { const [m, v] = c.f.upi[c.f.upi.length - 1], per = (v * 1e9) / (new Date(+m.slice(0, 4), +m.slice(5), 0).getDate() * 86400); return { label: "UPI payments since you came here", big: <Ticker start={() => 0} per={per} />, sub: `At the average pace of ${mLong(m)}, ${fmt(Math.round(per / 100) * 100)} a second`, art: <Art box="0 0 120 120">{Array.from({ length: 121 }, (_, i) => { const x = i % 11, y = Math.floor(i / 11), eye = (x < 4 && y < 4) || (x > 6 && y < 4) || (x < 4 && y > 6); return eye || rnd(i + 3) < 0.45 ? null : <rect key={i} x={x * 11} y={y * 11} width={9} height={9} rx={2.5} fill={c.th.mark[i % 4]} />; })}{[[0, 0], [77, 0], [0, 77]].map(([x, y]) => <g key={`${x}${y}`}><rect x={x + 4} y={y + 4} width={34} height={34} rx={8} fill="none" stroke={c.th.ink} strokeWidth={6} /><rect x={x + 14} y={y + 14} width={14} height={14} rx={4} fill={c.th.mark[0]} /></g>)}</Art>, src: "NPCI figures in press reports" }; } },
  { id: "people", name: "Population clock", group: "India now", theme: "light", sizes: ["w"], face: (c) => { const [[y0, a], [y1, b]] = c.f.people, per = ((b - a) * 1e6) / ((y1 - y0) * 365.25 * 86400), t0 = Date.UTC(y0, 6, 1); return { label: "People in India, UN projection", big: <Ticker start={(n) => a * 1e6 + ((n - t0) / 1000) * per} per={per} />, sub: `One more person about every ${fmt(1 / per, 1)} seconds. The government's own projection is lower, at 142.3 crore for March 2026.`, tight: true, src: "UN World Population Prospects 2024" }; } },
  { id: "jobs", name: "Unemployment", group: "India now", theme: "light", sizes: ["s", "w"], face: (c) => { const p = c.f.jobs, [m, v] = p[p.length - 1]; return { label: `Unemployment, ${mLong(m)}`, big: `${fmt(v, 1)}%`, sub: `It was ${fmt(p[0][1], 1)}% a year before`, art: <Spark pts={p.map((x) => x[1])} lo={3} hi={6} c={c.th.mark[0]} fill={`${c.th.ink}26`} />, src: "MoSPI labour force survey. The scale starts at 3%", brief: "MoSPI. Scale starts at 3%" }; } },
  { id: "phones", name: "Phone connections", group: "India now", theme: "light", sizes: ["s", "w"], face: (c) => { const p = c.f.phones; return { label: `Phone connections, ${mLong(p.m)}`, big: `${fmt(p.total / 10, 1)} crore`, sub: c.size === "s" ? undefined : `Mobile, in crore: ${p.ops.slice(0, 2).map(([n, v]) => `${n.split(" ").pop()} ${fmt(v / 10, 1)}`).join(", ")}`, art: <Art box="0 0 130 96">{p.ops.map(([n, v], i) => <path key={n} d={`M${i * 32 + 2} ${96 - (v / p.ops[0][1]) * 88}h18l9 9V96h-27Z`} fill={c.th.mark[i] === "#ffffff" ? "#ffffff" : c.th.mark[i]} />)}</Art>, src: "TRAI. Cards show Jio, Airtel, Vi and BSNL", brief: "TRAI. Jio, Airtel, Vi and BSNL" }; } },
  { id: "ev", name: "Electric vehicles", group: "India now", theme: "light", sizes: ["s", "w"], face: (c) => { const { now: n, then } = c.f.ev, up = (n.v / then - 1) * 100; return { label: c.size === "s" ? `EVs, January to ${MONTH[n.n - 1]} 2026` : `EVs registered, January to ${MONTH[n.n - 1]} 2026`, big: `${fmt(n.v / 1e5, 1)} lakh`, sub: c.size === "s" ? `Up ${fmt(up)}% in a year` : `Up ${fmt(up)}% on the year before`, art: <Art box="0 0 130 90"><path d="M8 70C6 52 14 46 30 44L44 24Q48 18 56 18H84Q92 18 97 24L108 42C122 44 126 54 124 70Z" fill={c.th.mark[0]} /><path d="M50 28H68V42H42ZM74 28H88L96 42H74Z" fill={c.th.ground} /><circle cx={36} cy={72} r={13} fill={c.th.mark[1]} stroke={c.th.ground} strokeWidth={5} /><circle cx={98} cy={72} r={13} fill={c.th.mark[1]} stroke={c.th.ground} strokeWidth={5} /><path d="M72 46 62 60h8l-4 12 13-17h-8l5-9Z" fill="#f2853f" /></Art>, src: "Vahan dashboard" }; } },
  { id: "world", name: "India's world rank", group: "India now", theme: "light", sizes: ["s", "w"], face: (c) => { const i = +(c.opt || 0) % c.f.ranks.length, [m, r, of, y] = c.f.ranks[i]; return { label: `${m.replace("GDP (PPP)", "GDP at local prices")}, ${y}`, big: ordinal(r), sub: `of ${of} countries`, more: <button type="button" onClick={() => c.setOpt(String((i + 1) % c.f.ranks.length))} className="font-plex text-[13px] rounded-full px-3 min-h-[34px] border" style={{ borderColor: `${c.th.ink}80` }}>Next measure</button>, art: c.size === "w" ? <Art box="0 0 130 110"><rect x={2} y={52} width={40} height={58} fill={`${c.th.ink}73`} /><rect x={45} y={24} width={40} height={86} fill={c.th.mark[0]} /><rect x={88} y={70} width={40} height={40} fill={`${c.th.ink}73`} /></Art> : undefined, src: "Our World in Data" }; } },
  { id: "isro", name: "ISRO launches", group: "Nature and space", theme: "light", sizes: ["s", "w"], face: (c) => { const i = c.f.isro; return { label: `ISRO launches in ${i.year}`, big: String(i.n), sub: `Latest: ${i.mission.split(" / ")[0]}${c.size === "s" ? "" : `, ${day(i.date)}`}`, art: <Art box="0 0 110 130">{Array.from({ length: 14 }, (_, k) => <circle key={k} cx={rnd(k) * 110} cy={rnd(k + 40) * 120} r={1 + rnd(k + 9) * 1.6} fill="#ffffff" opacity={0.7} />)}<path d="M58 4C76 20 80 40 80 60V86H36V60C36 40 40 20 58 4Z" fill="#ffffff" /><path d="M36 62 18 88V102L36 92ZM80 62 98 88V102L80 92Z" fill="#f2853f" /><circle cx={58} cy={46} r={9} fill="#5f8ee6" /><path d="M46 90H70L64 126 58 112 52 126Z" fill="#f2853f" /></Art>, src: `ISRO. ${i.total} orbital launches since 1979`, brief: `${i.total} launches since 1979` }; } },
  { id: "eclipse", name: "Eclipse in my city", group: "Nature and space", theme: "light", sizes: ["s", "w"], face: (c) => { const e = c.f.eclipse.find((x) => x.city === c.city)!, n = c.now ? daysTo("2027-08-02", c.now) : null, [h, m] = e.max.split(":").map(Number); return { label: `Sun covered in ${c.city}`, big: `${fmt(e.obsc)}%`, sub: c.size === "s" ? "2 August 2027" : `2 August 2027, ${h > 12 ? h - 12 : h}:${String(m).padStart(2, "0")} pm${n !== null && n >= 0 ? `. ${inDays(n)}` : ""}`, art: <Art box="0 0 110 110"><circle cx={56} cy={56} r={52} fill="#f2853f" opacity={0.25} /><clipPath id="bd-sun"><circle cx={56} cy={56} r={38} /></clipPath><circle cx={56} cy={56} r={38} fill="#f2853f" /><circle cx={r2(56 - 76 * (1 - e.mag) * 0.7)} cy={r2(56 + 76 * (1 - e.mag) * 0.71)} r={38} fill={c.th.ground} clipPath="url(#bd-sun)" /></Art>, src: "SankhyaIQ eclipse table. Never look at the sun without certified glasses", brief: "Never look without eclipse glasses" }; } },
  { id: "tigers", name: "Wild animals", group: "Nature and space", theme: "light", sizes: ["s", "w"], face: (c) => { const i = +(c.opt || c.f.wild.findIndex((w) => w[0] === "Tiger")) % c.f.wild.length, [n, v, y] = c.f.wild[i]; return { label: `${n}, counted in the wild`, big: fmt(v), sub: y === "Not stated" ? undefined : `Count for ${y}`, more: <button type="button" onClick={() => c.setOpt(String((i + 1) % c.f.wild.length))} className="font-plex text-[13px] rounded-full px-3 min-h-[34px] border" style={{ borderColor: `${c.th.ink}80` }}>Next animal</button>, art: c.size === "w" ? <Art box="0 0 120 110">{[[30, 34, 13], [58, 20, 14], [88, 32, 13], [14, 62, 11]].map(([x, y, r]) => <ellipse key={`${x}${y}`} cx={x} cy={y} rx={r * 0.8} ry={r} fill={c.th.ink} />)}<path d="M58 46C82 46 100 70 98 88C96 104 78 104 58 104S22 104 20 88C18 70 36 46 58 46Z" fill={c.th.ink} /></Art> : undefined, src: "NTCA, WII and state surveys" }; } },
  { id: "rain", name: "Monsoon 2026", group: "Nature and space", theme: "light", sizes: ["s", "w"], face: (c) => { const m = c.f.monsoon; return { label: "Monsoon rain, 2026", big: `${m.pct}%`, sub: c.size === "s" ? "of a normal year" : `of normal: ${fmt(m.mm)} mm against ${fmt(m.lpa)} mm`, art: <Art box="0 0 100 120"><path d="M20 14H80V106Q80 116 70 116H30Q20 116 20 106Z" fill={`${c.th.ink}2e`} /><path d={`M20 ${r2(116 - m.pct * 0.92)}H80V106Q80 116 70 116H30Q20 116 20 106Z`} fill={c.th.mark[1]} /><path d="M12 24H88" stroke={c.th.ink} strokeWidth={3} strokeDasharray="6 5" /></Art>, src: "IMD. The dashed line is a normal year" }; } },
  { id: "poster", name: "Poster of the day", group: "Nature and space", theme: "light", sizes: ["l", "w"], face: (c) => { const n = c.now ? Math.floor((c.now.getTime() + 5.5 * 36e5) / 864e5) : 0, [s, slug, title] = c.f.posters[(n * 37) % c.f.posters.length]; return { label: "Poster of the day", big: title, tight: true, more: <Link href={`/gallery/${s}`} className="font-plex text-[13px] underline underline-offset-4">See all posters</Link>, art: c.now ? <Poster src={`/images/posters/${s}/${slug}-thumb.webp`} /> : undefined, src: "SankhyaIQ. Sources are on the poster" }; } },
];
export const TILE = new Map(TILES.map((t) => [t.id, t]));

export function Face({ tile, c }: { tile: Tile; c: Ctx }) {
  const f = tile.face(c), s = c.size;
  const art = s === "s" ? "w-[42%] h-[27%] sm:h-[33%] right-3 bottom-[44px]" : s === "w" ? "w-[34%] h-[62%] right-4 bottom-9" : tile.id === "poster" ? "w-[60%] h-[66%] right-4 bottom-4" : tile.id === "state" ? "w-[40%] h-[56%] right-5 bottom-14" : "w-[58%] h-[46%] right-5 bottom-11";
  const spark = tile.id === "inflation" || tile.id === "jobs";
  return (
    <div className="absolute inset-0 p-3.5 sm:p-5 flex flex-col overflow-hidden">
      {f.art && (spark ? f.art : <div className={`absolute ${art} ${s === "s" && f.more ? "opacity-0" : ""}`} aria-hidden>{f.art}</div>)}
      <p className="relative font-plex text-[13px] sm:text-[14px] leading-[17px] sm:leading-[18px] font-semibold">{f.label}</p>
      <p className={`relative font-playfair tracking-[-0.5px] mt-1.5 text-balance ${f.tight ? "text-[26px] leading-[27px] sm:text-[34px] sm:leading-[35px]" : s === "l" ? "text-[44px] leading-[44px] sm:text-[62px] sm:leading-[58px]" : s === "w" ? "text-[38px] leading-[38px] sm:text-[50px] sm:leading-[48px]" : "text-[30px] leading-[30px] sm:text-[42px] sm:leading-[42px]"}`}>{f.big}</p>
      {f.sub && <p className={`relative font-plex text-[13px] leading-[17px] mt-1.5 ${s === "s" ? "" : "max-w-[64%]"} ${tile.id === "people" ? "!max-w-none" : ""}`}>{f.sub}</p>}
      {f.more && <div className="relative mt-3">{f.more}</div>}
      <p className={`relative mt-auto pt-2 font-plex text-[11px] sm:text-[12px] leading-[14px] ${tile.id === "poster" ? "max-w-[36%]" : ""}`} style={{ color: c.th.soft }}>{s === "s" ? f.brief ?? f.src : f.src}</p>
    </div>
  );
}
