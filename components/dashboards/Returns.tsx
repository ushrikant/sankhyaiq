"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import Panel from "@/components/stage/Panel";
import { GREY, NAVY, PALE, SOFT, T } from "@/components/stage/themes";
import { niceTicks } from "@/components/charts/theme";
import { At, Grid, Plot, Small, Stroke, fmt, line, r2, signed } from "@/components/stage/kit";
import { Chip, Choose, Segments, Switch, Take, calm, ease, linkWith, readHash, useCount } from "@/components/play/kit";
import { ASSETS, BASIS, GROWTH, INFLATION, LAST, PRICES, START, YEARLY, YEARS, afterInflation, asset, dearer, perYear, times, type Id } from "@/lib/returns";

const TH = T.sand;
const SOURCE = "BSE, NSE, Reserve Bank of India, EPFO, National Savings Institute, SBI, LIC and the World Bank. Calculated by SankhyaIQ.";
const NOTE = "Money goes in at the end of the year shown and every return is added back. Shares leave out dividends. Tax and fees are left out. Deposit rates before 2009 are the middle of RBI's range for major banks, not SBI's own. LIC is our own estimate from published bonus rates. The past does not tell you what comes next.";
const PUT: Record<Id, string> = { sensex: "the Sensex", nifty: "the Nifty 50", gold: "gold", pf: "a provident fund", ppf: "PPF", bonds: "government bonds", fd: "an SBI deposit", lic: "an LIC Endowment plan" };
const rs = (n: number) => (n >= 1e7 ? `Rs ${fmt(n / 1e7, 2)} crore` : n >= 1e5 ? `Rs ${fmt(n / 1e5, 2)} lakh` : `Rs ${fmt(Math.round(n))}`);
const pct = (p: number) => (Math.abs(p) < 0.05 ? "0%" : `${signed(p, Math.abs(p) < 10 ? 1 : 0)}%`);
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

// One line on the chart: an amount put into one asset at the end of one year. from 0 is 1990.
type Row = { key: string; id: Id; from: number; amount: number };
type View = "total" | "years";
const PRESET: Row[] = ASSETS.map((a) => ({ key: a.id, id: a.id, from: 0, amount: 1000 }));
const SAMPLE: Row[] = (["sensex", "gold", "fd"] as Id[]).map((id) => ({ key: `${id}10`, id, from: 10, amount: 10000 }));

// Growth between two year ends, so lines move smoothly while they play.
const between = (v: number[], t: number) => { const i = Math.floor(t), k = t - i; return k ? v[i] * Math.pow(v[i + 1] / v[i], k) : v[i]; };
// mix runs from 0, plain returns, to 1, returns after inflation.
const factor = (r: { id: Id; from: number }, t: number, mix: number) => between(GROWTH[r.id], t) / GROWTH[r.id][r.from] / Math.pow(between(PRICES, t) / PRICES[r.from], mix);
const inYear = (id: Id, i: number, mix: number) => ((1 + YEARLY[id][i] / 100) / Math.pow(1 + INFLATION[i] / 100, mix) - 1) * 100;

function useMix(on: boolean) {
  const [m, setM] = useState(on ? 1 : 0);
  const now = useRef(m);
  useEffect(() => {
    const a = now.current, b = on ? 1 : 0;
    if (a === b) return;
    if (calm()) { now.current = b; setM(b); return; }
    const t0 = performance.now();
    let id = 0;
    const step = (n: number) => { const t = Math.min(1, (n - t0) / 700); now.current = a + (b - a) * ease(t); setM(now.current); if (t < 1) id = requestAnimationFrame(step); };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [on]);
  return m;
}

// Names at the ends of the lines, pushed apart so none overlap.
function spread(items: { key: string; y: number }[], gap: number) {
  const s = [...items].sort((a, b) => a.y - b.y);
  s.forEach((it, i) => { if (i) it.y = Math.max(it.y, s[i - 1].y + gap); });
  let top = 101;
  for (let i = s.length - 1; i >= 0; i--) { s[i].y = Math.min(s[i].y, top); top = s[i].y - gap; }
  return new Map(s.map((i) => [i.key, i.y]));
}

type ChartProps = { rows: Row[]; mix: number; view: View; end: number; cur: number | null; setCur: (i: number | null) => void; hot: string | null; pick: string | null; log: boolean; own: boolean; label: string };
const tag = (r: Row, own: boolean) => (own ? `${asset(r.id).short} ${START + r.from}` : asset(r.id).short);

function Chart({ rows, mix, view, end, cur, setCur, hot, pick, log, own, label }: ChartProps) {
  const field = useRef<HTMLDivElement>(null);
  const live = rows.filter((r) => r.from < end - 0.01);
  const first = Math.min(LAST - 1, ...rows.map((r) => r.from)), n = LAST - first;
  const main = live.find((r) => r.key === pick) ?? live[0];
  const move = (e: PointerEvent) => {
    const b = field.current!.getBoundingClientRect(), x = clamp((e.clientX - b.left) / b.width, 0, 0.999);
    setCur(clamp(view === "total" ? Math.round(first + x * n) : first + Math.floor(x * n) + 1, first + 1, Math.max(first + 1, Math.floor(end))));
  };
  const steps = (r: Row) => { const t: number[] = []; for (let i = r.from; i <= Math.floor(end); i++) t.push(i); if (end % 1) t.push(end); return t; };
  const X = (t: number) => ((t - first) / n) * 100;
  let svg: ReactNode = null, words: ReactNode = null, ticks: [number, string][] = [], y0 = 100;

  if (view === "total") {
    const base = main && (!own || pick) ? main : null;
    const paths = live.map((r) => ({ r, p: steps(r).map((t) => [t, factor(r, t, mix)] as [number, number]) }));
    const cost = base && mix < 0.98 ? steps(base).map((t) => [t, Math.pow(between(PRICES, t) / PRICES[base.from], 1 - mix)] as [number, number]) : null;
    const all = [...paths.flatMap((l) => l.p.map((q) => q[1])), ...(cost ?? []).map((q) => q[1]), 1];
    const lo = Math.min(...all), hi = Math.max(...all, 1.25);
    const a = log ? Math.log(lo) - 0.05 : lo - (lo < 1 ? 0.02 * (hi - lo) : 0), b = log ? Math.log(hi) + 0.05 : hi + 0.02 * (hi - lo);
    const y = (f: number) => 100 - (((log ? Math.log(f) : f) - a) / (b - a)) * 100;
    ticks = (log ? [0.5, 1, 2, 4, 8, 16, 32, 64, 128].filter((f) => f >= lo * 0.97 && f <= hi) : niceTicks((lo - 1) * 100, (hi - 1) * 100, 5).map((v) => 1 + v / 100)).map((f) => [y(f), `${fmt(Math.round((f - 1) * 100))}%`.replace("-", "−")]);
    y0 = y(1);
    const tops = spread([...paths.map(({ r }) => ({ key: r.key, y: y(factor(r, end, mix)) })), ...(cost ? [{ key: "prices", y: y(cost[cost.length - 1][1]) }] : [])], 5.2);
    const faint = (k: string) => (hot && hot !== k ? 0.22 : 1);
    svg = <>
      {paths.map(({ r, p }) => <g key={r.key} opacity={faint(r.key)}><Stroke d={line(p.map(([t, f]) => [X(t), y(f)]))} c={asset(r.id).c} dash={asset(r.id).dash} w={hot === r.key ? 4.5 : 3} /></g>)}
      {cost && <Stroke d={line(cost.map(([t, f]) => [X(t), y(f)]))} c={NAVY} w={2} dash="1 5" />}
      {cur !== null && <Stroke d={`M${r2(X(cur))} 0V100`} c={NAVY} w={1} />}
    </>;
    words = <>
      {cur !== null && live.filter((r) => r.from < cur).map((r) => <At key={r.key} x={X(cur)} y={y(factor(r, cur, mix))} className="w-2.5 h-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-[#f5f7fa] pointer-events-none" style={{ background: asset(r.id).c, opacity: faint(r.key) }} />)}
      {live.map((r) => <At key={r.key} x={X(end)} y={tops.get(r.key)!} className="pl-2 -translate-y-1/2 whitespace-nowrap font-plex text-[13px] leading-4 font-semibold pointer-events-none" style={{ color: asset(r.id).c, opacity: faint(r.key) }}>{tag(r, own)}</At>)}
      {cost && <At x={X(end)} y={tops.get("prices")!} className="pl-2 -translate-y-1/2 whitespace-nowrap font-plex text-[13px] leading-4 font-semibold pointer-events-none">Prices</At>}
    </>;
  } else {
    const idx = Array.from({ length: Math.max(0, Math.floor(end) - first) }, (_, k) => first + k), val = (r: Row, i: number) => inYear(r.id, i, mix);
    const all = [0, ...live.flatMap((r) => idx.filter((i) => i >= r.from).map((i) => val(r, i))), ...idx.map((i) => INFLATION[i] * (1 - mix))];
    const lo = Math.min(...all) - 6, hi = Math.max(...all) + 6, y = (v: number) => 100 - ((v - lo) / (hi - lo)) * 100, w = 100 / n, X2 = (i: number) => (i - first) * w;
    ticks = niceTicks(lo, hi, 6).map((v) => [y(v), `${fmt(v)}%`.replace("-", "−")]);
    y0 = y(0);
    const bars = main ? idx.filter((i) => i >= main.from).map((i) => ({ i, v: val(main, i) })) : [], best = bars.reduce((p, q) => (q.v > p.v ? q : p), bars[0]), worst = bars.reduce((p, q) => (q.v < p.v ? q : p), bars[0]);
    svg = <>
      {cur !== null && <rect x={r2(X2(cur - 1))} width={r2(w)} y={0} height={100} fill={PALE} />}
      {bars.map(({ i, v }) => <rect key={i} x={r2(X2(i) + w * 0.16)} width={r2(w * 0.68)} y={r2(Math.min(y(0), y(v)))} height={r2(Math.abs(y(v) - y(0)))} fill={asset(main!.id).c} />)}
      {live.filter((r) => r !== main).map((r) => <Stroke key={r.key} d={idx.filter((i) => i >= r.from).map((i) => `M${r2(X2(i) + w / 2)} ${r2(y(val(r, i)))}h0.001`).join("")} c={`${asset(r.id).c}8c`} w={5} />)}
      {mix < 0.98 && <g opacity={1 - mix}><Stroke d={idx.map((i) => `M${r2(X2(i) + w * 0.08)} ${r2(y(INFLATION[i]))}H${r2(X2(i) + w * 0.92)}`).join("")} c={NAVY} w={2.5} /></g>}
    </>;
    const flag = (b: { i: number; v: number }, up: boolean) => <At key={up ? "b" : "w"} x={clamp(X2(b.i) + w / 2, 4, 96)} y={y(b.v)} className={`-translate-x-1/2 ${up ? "-translate-y-full pb-0.5" : "pt-0.5"} font-playfair text-[20px] leading-[22px] pointer-events-none`}>{pct(b.v)}</At>;
    words = bars.length > 1 && best.v !== worst.v ? <>{flag(best, true)}{worst.v < 0 && flag(worst, false)}</> : null;
  }

  const years = view === "total" ? [0, 5, 10, 15, 20, 25, 30, 35].map((t) => [X(t), START + t] as const) : [0, 4, 9, 14, 19, 24, 29, 34].map((i) => [((i - first + 0.5) / n) * 100, YEARS[i]] as const);
  const shown = years.filter(([x]) => x >= 0);
  return (
    <div className={`pl-[50px] ${view === "total" ? (own ? "pr-[78px]" : "pr-[54px]") : ""}`}>
      <div ref={field} className="relative touch-pan-y cursor-crosshair" onPointerMove={move} onPointerDown={move} onPointerLeave={(e) => e.pointerType === "mouse" && setCur(null)}>
        <Plot className="h-[340px] sm:h-[420px]" label={label} svg={<>{ticks.map(([y]) => <Stroke key={y} d={`M0 ${r2(y)}H100`} c={GREY} w={1} />)}<Stroke d={`M0 ${r2(y0)}H100`} c={NAVY} w={1.5} />{svg}</>}>
          {ticks.map(([y, t]) => <At key={t} x={0} y={y} className="-translate-x-full -translate-y-1/2 pr-2 font-plex text-[13px] leading-4 tabular-nums pointer-events-none" style={{ color: SOFT }}>{t}</At>)}
          {words}
        </Plot>
      </div>
      <div className="relative h-6 mt-2 font-plex text-[13px] leading-4" style={{ color: SOFT }}>{shown.map(([x, t], i) => <span key={t} className={`absolute top-0 -translate-x-1/2 ${shown.length > 5 && i % 2 ? "hidden sm:block" : ""}`} style={{ left: `${r2(x)}%` }}>{t}</span>)}</div>
    </div>
  );
}

const ROW = 46;
function Score({ r, own, v, sub, pos, on, hot, toggle, choose, hover, drop }: { r: Row; own: boolean; v: number; sub: string; pos: number; on: boolean; hot: boolean; toggle?: () => void; choose: () => void; hover: (k: string | null) => void; drop?: () => void }) {
  const a = asset(r.id), n = useCount(v, 260), name = own ? `${a.short}, end of ${START + r.from}` : a.name;
  return (
    <li className="absolute inset-x-0 flex items-center gap-3 border-t border-hair" style={{ height: ROW, transform: `translateY(${pos * ROW}px)`, transition: "transform .4s cubic-bezier(.22,1,.36,1)", opacity: on ? 1 : 0.45 }} onPointerEnter={(e) => e.pointerType === "mouse" && on && hover(r.key)} onPointerLeave={() => hover(null)}>
      {toggle ? <input type="checkbox" checked={on} onChange={toggle} aria-label={`Show ${a.name}`} className="w-[18px] h-[18px] shrink-0 cursor-pointer" style={{ accentColor: a.c }} /> : <span className="w-3 h-3 rounded-full shrink-0" style={{ background: a.c }} aria-hidden />}
      <button type="button" onClick={choose} aria-pressed={hot} className="flex-1 min-w-0 flex items-center justify-between gap-3 text-left h-full">
        <span className="min-w-0"><span className={`block font-plex text-base leading-5 truncate ${hot ? "font-semibold" : ""}`}>{name}</span><span className="block font-plex text-[13px] leading-[17px]" style={{ color: SOFT }}>{sub}</span></span>
        <span className="font-playfair text-[24px] leading-6 whitespace-nowrap tabular-nums" style={{ color: v < -0.05 ? "#c2410c" : NAVY }}>{pct(n)}</span>
      </button>
      {drop && <button type="button" data-nopic onClick={drop} aria-label={`Remove ${name}`} className="w-8 h-8 -mr-1 shrink-0 grid place-items-center rounded-[4px] hover:bg-hover"><svg viewBox="0 0 16 16" className="w-3.5 h-3.5" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden><path d="M3 3l10 10M13 3 3 13" /></svg></button>}
    </li>
  );
}

const PlayIcon = ({ on }: { on: boolean }) => <svg viewBox="0 0 16 16" className="w-4 h-4" fill="currentColor" aria-hidden><path d={on ? "M3 2h4v12H3zM9 2h4v12H9z" : "M4 2l10 6-10 6z"} /></svg>;

const GUESS: [string, number][] = [["Rs 500", 500], ["Rs 1,500", 1500], ["Rs 5,000", 5000], ["Rs 15,000", 15000]];

// The main graph. lead is the shorter version on the home page.
export function ReturnsChart({ lead = false }: { lead?: boolean }) {
  const [real, setReal] = useState(false), [view, setView] = useState<View>("total"), [log, setLog] = useState(false), [own, setOwn] = useState(false);
  const [end, setEnd] = useState(LAST), [cur, setCur] = useState<number | null>(null), [play, setPlay] = useState(false);
  const [off, setOff] = useState<string[]>([]), [pick, setPick] = useState<string | null>(null), [over, setOver] = useState<string | null>(null), [guess, setGuess] = useState<number | null>(null);
  const [mine, setMine] = useState<Row[]>(SAMPLE), [form, setForm] = useState({ id: "gold", year: "2010", amount: "10000" });
  const mix = useMix(real);

  useEffect(() => {
    if (lead) return;
    const read = () => {
      const h = readHash();
      if (!["r", "v", "d", "p", "o", "y"].some((k) => h.has(k))) return;
      setReal(h.get("r") === "1"); setView(h.get("v") === "years" ? "years" : "total"); setLog(h.get("d") === "1");
      const y = +(h.get("y") ?? 0) - START;
      setEnd(y >= 1 && y <= LAST ? y : LAST);
      const rows = (h.get("o") ?? "").split("_").map((x, k) => { const [id, yr, amt] = x.split("."), from = +yr - START, amount = Math.round(+amt); return ASSETS.some((a) => a.id === id) && from >= 0 && from < LAST && amount >= 1 && amount <= 1e9 ? { key: `${id}${from}s${k}`, id: id as Id, from, amount } : null; }).filter((x): x is Row => !!x).slice(0, 8);
      if (rows.length) { setMine(rows); setOwn(true); setPick(null); } else { setOwn(false); setPick(ASSETS.some((a) => a.id === h.get("p")) ? h.get("p") : null); }
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [lead]);

  const rows = own ? mine : PRESET, live = rows.filter((r) => own || !off.includes(r.key)), first = Math.min(LAST - 1, ...rows.map((r) => r.from));
  useEffect(() => {
    if (!play) return;
    let id = 0, last = performance.now();
    const step = (n: number) => { const d = (n - last) / 230; last = n; setEnd((e) => Math.min(LAST, e + d)); id = requestAnimationFrame(step); };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [play]);
  useEffect(() => { if (play && end >= LAST) setPlay(false); }, [play, end]);
  const start = () => { if (play) return setPlay(false); setCur(null); if (calm()) return setEnd(LAST); if (end >= LAST) setEnd(first + 0.5); setPlay(true); };

  const at = clamp(cur ?? Math.floor(end + 0.001), first + 1, LAST), m = real ? 1 : 0;
  const board = rows.map((r) => {
    const began = r.from < at, v = !began ? 0 : view === "total" ? (factor(r, at, m) - 1) * 100 : inYear(r.id, at - 1, m);
    const worth = r.amount * (began ? factor(r, at, m) : 1);
    return { r, v, on: live.includes(r) && began, sub: !began ? "Not put in yet" : view === "total" ? `${rs(worth)}${real ? ` in ${START + r.from} rupees` : own ? ` from ${rs(r.amount)}` : ""}` : `${asset(r.id).group}` };
  });
  const order = [...board].sort((p, q) => +q.on - +p.on || q.v - p.v).map((b) => b.r.key);
  const hot = over ?? pick, chosen = live.find((r) => r.key === pick) ?? live[0] ?? rows[0], ends = Math.max(chosen.from + 1, Math.floor(end + 0.001));
  const total = mine.filter((r) => r.from < at).reduce((s, r) => ({ put: s.put + r.amount, now: s.now + r.amount * times(r.id, r.from, at), need: s.need + r.amount * dearer(r.from, at) }), { put: 0, now: 0, need: 0 });
  const by = START + ends, series = YEARS.slice(chosen.from, ends).map((_, k) => inYear(chosen.id, chosen.from + k, m)), lost = series.filter((v) => v < 0).length, cap = (s: string) => s[0].toUpperCase() + s.slice(1);
  const title = own && view === "total" && !pick
    ? total.put ? `${rs(total.put)} of your money became ${rs(total.now)}. It needed ${rs(total.need)} to keep up with prices` : "Add your money below"
    : view === "total"
      ? `${real ? "After inflation, " : ""}${rs(chosen.amount)} put in ${PUT[chosen.id]} in ${START + chosen.from} ${factor(chosen, ends, m) >= 1 ? "grew" : "fell"} to ${rs(chosen.amount * factor(chosen, ends, m))} by ${by}`
      : real
        ? `After inflation, ${PUT[chosen.id]} lost value in ${lost} of ${series.length} years`
        : lost ? `${cap(PUT[chosen.id])} gained ${fmt(Math.max(...series))}% in its best year and lost ${fmt(-Math.min(...series))}% in its worst` : chosen.id === "lic" ? "An LIC Endowment plan earned about 7% a year" : `${cap(PUT[chosen.id])} paid between ${fmt(Math.min(...series), 1)}% and ${fmt(Math.max(...series), 1)}% a year`;
  const deck = view === "total"
    ? real ? "Return in per cent after taking out the rise in prices. At 0% the money only kept up with prices." : `Return in per cent since the money went in.${own && !pick ? " Tap a name to see how much prices rose in the same years." : " The dotted line shows how much prices rose."}`
    : real ? `Return in each single year after inflation. Bars show ${PUT[chosen.id]}, dots show the rest.` : `Return in each single year. Bars show ${PUT[chosen.id]}, dots show the rest and the dark dashes show inflation.`;
  const label = `${title}. ${board.filter((b) => b.on).map((b) => `${asset(b.r.id).name}: ${pct(b.v)}`).join(". ")}`;
  const reset = () => { setPick(null); setOver(null); setCur(null); setPlay(false); setEnd(LAST); };
  const amount = Math.round(+form.amount.replace(/[^\d.]/g, "")), ok = amount >= 1 && amount <= 1e9 && mine.length < 8;
  const add = () => { if (!ok) return; const from = +form.year - START; setMine([...mine, { key: `${form.id}${from}n${Date.now()}`, id: form.id as Id, from, amount }]); reset(); };
  const link = () => linkWith({ v: view, ...(real ? { r: "1" } : {}), ...(log ? { d: "1" } : {}), ...(ends < LAST ? { y: String(START + ends) } : {}), ...(own ? { o: mine.map((r) => `${r.id}.${START + r.from}.${r.amount}`).join("_") } : pick ? { p: pick } : {}) });
  const slots = Math.max(rows.length + (own ? 0 : 1), 3);

  return (
    <Panel theme={TH} className="lg:col-span-12" headClass="max-w-[40ch] min-h-[99px] sm:min-h-[86px]" deckClass="max-w-[92ch] min-h-[48px] sm:min-h-0" title={title} deck={deck} source={SOURCE} note={NOTE}>
      <div data-nopic className="flex flex-wrap items-center gap-x-5 gap-y-3 mb-7">
        <Segments th={TH} label="Inflation" items={[["no", "Before inflation"], ["yes", "After inflation"]]} v={real ? "yes" : "no"} set={(k) => setReal(k === "yes")} />
        <Segments th={TH} label="View" items={[["total", "Total return"], ["years", "Each year"]]} v={view} set={(k) => { setView(k); setCur(null); }} />
        {!lead && <Segments th={TH} label="Money" items={[["std", "Rs 1,000 in 1990"], ["own", "Your own money"]]} v={own ? "own" : "std"} set={(k) => { setOwn(k === "own"); reset(); }} />}
        {view === "total" && <Switch th={TH} on={log} set={setLog}>Stretch the early years</Switch>}
      </div>
      <div data-pic-cols="minmax(0,2fr) minmax(0,1fr)" className="grid lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] gap-x-10 gap-y-8 items-start">
        <div className="min-w-0">
          <Chart rows={live} mix={mix} view={view} end={end} cur={cur} setCur={setCur} hot={hot} pick={view === "years" ? chosen.key : pick} log={log} own={own} label={label} />
          <div data-nopic className="flex items-center gap-4 mt-3">
            <button type="button" onClick={start} className="inline-flex items-center gap-2 rounded-[4px] bg-cobalt text-white font-plex text-base font-medium pl-3.5 pr-4 h-10 hover:bg-navy transition-colors shrink-0"><PlayIcon on={play} />{play ? "Pause" : "Play"}</button>
            <input type="range" min={first + 1} max={LAST} step={1} value={Math.round(end)} onChange={(e) => { setPlay(false); setCur(null); setEnd(+e.target.value); }} aria-label="Up to which year" aria-valuetext={String(START + Math.round(end))} className="flex-1 min-w-0 h-10 cursor-pointer" style={{ accentColor: "#2360d8" }} />
            <span className="font-playfair text-[24px] leading-6 tabular-nums w-[52px] text-right">{START + Math.floor(end + 0.001)}</span>
          </div>
        </div>
        <div className="min-w-0">
          <div className="flex items-baseline justify-between gap-4 pb-2">
            <p className="font-playfair text-[24px] leading-[27px]">{view === "total" ? `By the end of ${START + at}` : `In ${START + at}`}</p>
            <Small c={SOFT} className="text-right">Inflation in {START + at}: {fmt(INFLATION[at - 1], 1)}%</Small>
          </div>
          <ol className="relative" style={{ height: slots * ROW }}>
            {board.map((b) => <Score key={b.r.key} {...b} own={own} pos={order.indexOf(b.r.key)} hot={pick === b.r.key} hover={setOver} choose={() => { if (!own && off.includes(b.r.key)) setOff(off.filter((k) => k !== b.r.key)); setPick(pick === b.r.key ? null : b.r.key); }} toggle={own ? undefined : () => { const hide = !off.includes(b.r.key); if (hide && live.length < 2) return; setOff(hide ? [...off, b.r.key] : off.filter((k) => k !== b.r.key)); if (hide && pick === b.r.key) setPick(null); }} drop={own && mine.length > 1 ? () => { setMine(mine.filter((r) => r.key !== b.r.key)); if (pick === b.r.key) setPick(null); } : undefined} />)}
            {!own && <li className="absolute inset-x-0 bottom-0 border-t border-b border-hair flex items-center justify-between gap-3" style={{ height: ROW }}><span className="flex items-center gap-3 font-plex text-base leading-5"><span className="w-[18px] border-t-[3px] border-dotted border-navy shrink-0" aria-hidden />{real ? "Prices, taken out" : "Prices"}</span><span className="font-playfair text-[24px] leading-6 tabular-nums">{real ? "0%" : pct(view === "total" ? (dearer(0, at) - 1) * 100 : INFLATION[at - 1])}</span></li>}
          </ol>
          {own && <Mine total={total} at={at} />}
        </div>
      </div>
      {own && (
        <form data-nopic onSubmit={(e) => { e.preventDefault(); add(); }} className="mt-8 pt-6 border-t border-hair grid grid-cols-2 lg:grid-cols-[1fr_1.4fr_1fr_auto] gap-3 items-end">
          <label className="font-plex text-[13px] leading-[18px]" style={{ color: SOFT }}>Amount in rupees<input inputMode="numeric" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value.replace(/[^\d]/g, "").slice(0, 10) })} className="mt-1 block w-full rounded-[4px] border border-pill bg-white px-3 h-11 font-plex text-base text-navy" /></label>
          <div className="order-first col-span-2 lg:order-none lg:col-span-1"><Small c={SOFT} className="mb-1">Put in</Small><Choose th={TH} id="ret-asset" label="Asset" v={form.id} set={(id) => setForm({ ...form, id })} items={ASSETS.map((a) => [a.id, a.name])} /></div>
          <div><Small c={SOFT} className="mb-1">At the end of</Small><Choose th={TH} id="ret-year" label="Year" v={form.year} set={(year) => setForm({ ...form, year })} items={Array.from({ length: LAST }, (_, i) => [String(START + i), String(START + i)])} /></div>
          <button type="submit" disabled={!ok} className="btn h-11 col-span-2 lg:col-span-1 disabled:opacity-40 disabled:pointer-events-none">Add to the chart</button>
          {mine.length >= 8 && <Small c={SOFT} className="col-span-2 lg:col-span-4">Eight is the most the chart can hold. Remove one to add another.</Small>}
        </form>
      )}
      {!lead && !own && (
        <div data-nopic className="mt-8 pt-5 border-t border-hair flex flex-wrap items-center gap-x-4 gap-y-3 min-h-[61px]">
          {guess === null ? <><p className="font-plex text-base leading-6 font-semibold">Guess: after inflation, what is Rs 1,000 in an SBI deposit from 1990 worth today?</p><div className="flex flex-wrap gap-2">{GUESS.map(([t, v]) => <Chip key={v} th={TH} onClick={() => { setGuess(v); setView("total"); setReal(true); setPick("fd"); setEnd(LAST); setCur(null); }}>{t}</Chip>)}</div></>
            : <p className="font-plex text-base leading-6" role="status"><b className="font-semibold">{guess === 1500 ? "Right." : "Not quite."}</b> It is about {rs(1000 * factor({ id: "fd", from: 0 }, LAST, 1))} in 1990 rupees. The deposit itself grew to {rs(1000 * factor({ id: "fd", from: 0 }, LAST, 0))}, but what cost Rs 1,000 in 1990 costs about {rs(1000 * dearer(0, LAST))} now.</p>}
        </div>
      )}
      <Take th={TH} name="sankhyaiq-returns-since-1990" title={`${title} | SankhyaIQ`} link={link} extra={lead ? <Link href="/dashboards/gold-sensex-fd-ppf-returns-since-1990" className="btn">Add your own money</Link> : undefined} />
    </Panel>
  );
}

function Mine({ total, at }: { total: { put: number; now: number; need: number }; at: number }) {
  if (!total.put) return null;
  const cells: [string, string][] = [["You put in", rs(total.put)], [`Worth at the end of ${START + at}`, rs(total.now)], ["Needed to keep up with prices", rs(total.need)], ["Gain after inflation", pct((total.now / total.need - 1) * 100)]];
  return <dl className="grid grid-cols-2 gap-x-6 border-t border-navy mt-1">{cells.map(([k, v]) => <div key={k} className="py-3 border-b border-hair"><dt className="font-plex text-[13px] leading-[17px]" style={{ color: SOFT }}>{k}</dt><dd className="font-playfair text-[24px] leading-[28px] mt-1">{v}</dd></div>)}</dl>;
}

// Inflation, year by year, with every number on show.
function Inflation() {
  const [on, setOn] = useState<number | null>(null);
  const top = Math.max(...INFLATION), last = on ?? LAST - 1, since = dearer(0, last + 1);
  return (
    <Panel theme={TH} className="lg:col-span-12" headClass="max-w-[40ch]" title={`What cost Rs 1,000 in 1990 cost ${rs(1000 * since)} by ${YEARS[last]}`} deck="Rise in consumer prices in India in each year, per cent. Point at a year to see what Rs 1,000 had become by then." source="World Bank, consumer prices. Calculated by SankhyaIQ.">
      <ol className="flex flex-col sm:flex-row sm:items-end gap-[3px] sm:h-[250px]" onPointerLeave={() => setOn(null)}>
        {YEARS.map((y, i) => (
          <li key={y} onPointerEnter={() => setOn(i)} onPointerDown={() => setOn(i)} className="flex sm:flex-col items-center sm:justify-end flex-1 sm:h-full min-w-0 gap-2 sm:gap-1">
            <span className="w-9 sm:hidden font-plex text-[13px] leading-[18px]" style={{ color: SOFT }}>{y}</span>
            <span className="order-2 sm:order-none font-plex text-[13px] leading-4 tabular-nums whitespace-nowrap">{fmt(INFLATION[i], 1)}</span>
            <span className="block h-3.5 w-[calc(var(--v)*0.74)] sm:w-full sm:h-[calc(var(--v)*0.8)]" style={{ "--v": `${r2((INFLATION[i] / top) * 100)}%`, background: i === last ? "#ea580c" : "#f8b48a" } as React.CSSProperties} />
            <span className={`hidden sm:block font-plex text-[13px] leading-4 ${i % 5 === 4 || !i ? "" : "lg:hidden xl:block"}`} style={{ color: SOFT }}>{String(y).slice(2)}</span>
          </li>
        ))}
      </ol>
    </Panel>
  );
}

// Every number, before and after inflation, with a file that opens in Excel.
function Table() {
  const [real, setReal] = useState(false);
  const val = (id: Id, i: number) => (real ? afterInflation(YEARLY[id][i], i) : YEARLY[id][i]);
  const csv = () => {
    const head = ["Year", "Inflation %", ...ASSETS.flatMap((a) => [`${a.name} %`, `${a.name} after inflation %`])];
    const text = [head, ...YEARS.map((y, i) => [y, INFLATION[i], ...ASSETS.flatMap((a) => [YEARLY[a.id][i].toFixed(2), afterInflation(YEARLY[a.id][i], i).toFixed(2)])]), [], ["Source: www.sankhyaiq.in/dashboards/gold-sensex-fd-ppf-returns-since-1990"]].map((r) => r.map((c) => (/,/.test(String(c)) ? `"${c}"` : c)).join(",")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([`\ufeff${text}`], { type: "text/csv" })); a.download = "sankhyaiq-returns-1991-2025.csv"; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  };
  const tint = (v: number) => (v < 0 ? `rgba(234,88,12,${r2(Math.min(0.5, 0.08 + -v / 60))})` : `rgba(35,96,216,${r2(Math.min(0.42, v / 90))})`);
  return (
    <Panel theme={TH} className="lg:col-span-12" headClass="max-w-[40ch]" title={real ? "Fixed returns lost to inflation in many years" : "Every return and every year's inflation, 1991 to 2025"} deck={real ? "Return in each year after inflation, per cent. Orange means the money bought less at the end of the year than at the start." : "Return in each year, per cent. Orange means a loss."} source={SOURCE}>
      <div data-nopic className="flex flex-wrap items-center gap-3 mb-5"><Segments th={TH} label="Inflation" items={[["no", "Before inflation"], ["yes", "After inflation"]]} v={real ? "yes" : "no"} set={(k) => setReal(k === "yes")} /><Chip th={TH} onClick={csv}>Download for Excel</Chip></div>
      <div className="overflow-auto max-h-[560px] border-y border-hair" tabIndex={0} role="region" aria-label="Returns by year">
        <table className="w-full min-w-[760px] font-plex text-base leading-5 tabular-nums border-separate border-spacing-0">
          <thead><tr>{["Year", "Inflation", ...ASSETS.map((a) => a.short)].map((h, i) => <th key={h} scope="col" className={`sticky top-0 z-10 py-2.5 px-3 font-semibold border-b border-pill ${i ? "text-right" : "text-left left-0 z-20"}`} style={{ background: TH.ground }}>{h}</th>)}</tr></thead>
          <tbody>{YEARS.map((y, i) => <tr key={y}><th scope="row" className="sticky left-0 text-left font-semibold px-3 py-1.5" style={{ background: TH.ground }}>{y}</th><td className="text-right px-3">{fmt(INFLATION[i], 1)}</td>{ASSETS.map((a) => { const v = val(a.id, i); return <td key={a.id} className="text-right px-3" style={{ background: tint(v) }}>{signed(v, 1)}</td>; })}</tr>).reverse()}</tbody>
          <tfoot><tr><th scope="row" className="sticky left-0 text-left font-semibold px-3 py-2.5 border-t border-navy" style={{ background: TH.ground }}>A year, on average</th><td className="text-right px-3 border-t border-navy font-semibold">{fmt(perYear(dearer(0, LAST), LAST), 1)}</td>{ASSETS.map((a) => <td key={a.id} className="text-right px-3 border-t border-navy font-semibold">{signed(perYear(factor({ id: a.id, from: 0 }, LAST, real ? 1 : 0), LAST), 1)}</td>)}</tr></tfoot>
        </table>
      </div>
    </Panel>
  );
}

function Method() {
  return (
    <Panel theme={TH} className="lg:col-span-12" headClass="max-w-[40ch]" title="Where each number comes from" deck="Some returns are exact and some are the closest public figure. Each one is described here." source={SOURCE} note="From the end of 1996 to the end of 2024 the Sensex rose 12.2% a year on price alone and 14.0% a year with dividends reinvested, by BSE's own figures. PF, PPF and LIC have limits on how much you can put in and when you can take it out.">
      <dl className="grid sm:grid-cols-2 xl:grid-cols-4 gap-x-8 gap-y-6">{ASSETS.map((a) => <div key={a.id} className="border-t border-pill pt-3"><dt className="font-plex text-base leading-5 font-semibold">{a.name}</dt><dd className="font-plex text-base leading-6 mt-1.5" style={{ color: SOFT }}>{BASIS[a.id]}</dd></div>)}</dl>
    </Panel>
  );
}

export default function Returns() {
  return <Grid><ReturnsChart /><Inflation /><Table /><Method /></Grid>;
}
