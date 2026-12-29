"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import Panel from "@/components/stage/Panel";
import { T } from "@/components/stage/themes";
import { niceTicks } from "@/components/charts/theme";
import { At, Grid, Mid, Name, Numbers, Plot, Small, Stroke, fmt, line, r2, signed } from "@/components/stage/kit";
import { Chip, Label, Segments, Switch, Take, linkWith, readHash, useCount } from "@/components/play/kit";
import { ASSETS, FY, LAST, SERIES, YEARS, grown, pairs, yearly, type AssetId } from "@/lib/time-machine";

const RBI = "Reserve Bank of India, Handbook of Statistics, yearly average prices in Mumbai. US Federal Reserve for the dollar. World Bank for consumer prices. Calculated by SankhyaIQ.";
const NOTE = "Gold and silver are averages for the financial year. The dollar and prices are for the calendar year in which it starts. Leaves out GST, making charges, bank fees and any interest. The past does not tell you what comes next. This is arithmetic, not investment advice.";
const rs = (n: number) => (n >= 1e7 ? `Rs ${fmt(n / 1e7, 2)} crore` : n >= 1e5 ? `Rs ${fmt(n / 1e5, 2)} lakh` : `Rs ${fmt(Math.round(n))}`);
const grams = (g: number) => (g >= 1000 ? `${fmt(g / 1000, 1)} kg` : `${fmt(g, g < 100 ? 1 : 0)} g`);
const AMOUNTS: [string, string][] = [["1000", "Rs 1,000"], ["10000", "Rs 10,000"], ["100000", "Rs 1 lakh"], ["1000000", "Rs 10 lakh"]];
const MOMENTS: [string, number][] = [["1991 reforms", 1991], ["2008 crash", 2008], ["2012 high", 2012], ["2020 pandemic", 2020]];
// Keeps 1995-96 on one line.
const fy = (i: number) => FY[i].replace("-", "\u2060-\u2060");
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const small = (n: string) => n.toLowerCase().replace("us ", "US ");

const ICON: Record<AssetId, JSX.Element> = {
  gold: <><path d="M9 12h22l7 18H2Z" fill="#ea580c" /><path d="M12 14h16l5 13H7Z" fill="#f8b48a" /></>,
  silver: <><circle cx="20" cy="21" r="15" fill="#2360d8" /><circle cx="20" cy="21" r="12" fill="#c9d3df" /><circle cx="20" cy="21" r="7.500" fill="none" stroke="#2360d8" strokeWidth="2" /></>,
  dollar: <><rect x="2" y="11" width="36" height="20" rx="2.500" fill="#0b8f63" /><rect x="5" y="14" width="30" height="14" rx="1.500" fill="#8fd0b7" /><circle cx="20" cy="21" r="5" fill="#0b8f63" /></>,
  prices: <><path d="M4 16h32l-4 17H8Z" fill="#a63c05" /><path d="M12 17l5-10M28 17l-5-10" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" /><path d="M14 21v8M20 21v8M26 21v8" stroke="#ffffff" strokeWidth="2.500" strokeLinecap="round" /></>,
};

function Lane({ id, name, c, value, top, x, rate, pos }: { id: AssetId; name: string; c: string; value: number; top: number; x: number; rate: number; pos: number }) {
  const v = useCount(value, 220);
  return (
    <li className="absolute inset-x-0" style={{ transform: `translateY(${pos * 92}px)`, transition: "transform .45s cubic-bezier(.22,1,.36,1)" }}>
      <div className="flex items-center gap-3">
        <svg viewBox="0 0 40 40" className="w-9 h-9 shrink-0" aria-hidden>{ICON[id]}</svg>
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-baseline gap-3"><Name>{name}</Name><span className="font-playfair text-[27px] sm:text-[32px] leading-[30px] whitespace-nowrap">{rs(v)}</span></div>
          <div className="h-[10px] rounded-full mt-1.5 bg-white/15"><div className="h-full rounded-full" style={{ width: `${r2(Math.max(1.5, (value / top) * 100))}%`, background: c, opacity: id === "prices" ? 0.75 : 1, transition: "width .2s linear" }} /></div>
          <Small c="#4c5a6e" className="mt-1">{id === "prices" ? "What you would need just to keep up" : x < 0.995 || x > 1.005 ? `${fmt(x, x < 9.95 ? 1 : 0)} times` : "No change"}{rate ? `, ${signed(rate, 1)}% a year` : ""}</Small>
        </div>
      </div>
    </li>
  );
}

function Machine() {
  const [amt, setAmt] = useState(10000), [buy, setBuy] = useState(FY.indexOf("1995-96")), [sell, setSell] = useState(LAST), [log, setLog] = useState(false), [play, setPlay] = useState(false), [off, setOff] = useState<AssetId[]>([]);
  useEffect(() => {
    const read = () => {
      const h = readHash(), b = FY.indexOf(h.get("b") ?? ""), s = FY.indexOf(h.get("s") ?? ""), a = +(h.get("a") ?? 0);
      if (b >= 0 && s > b) { setBuy(b); setSell(s); }
      if (AMOUNTS.some((x) => +x[0] === a)) setAmt(a);
      setLog(h.get("e") === "1");
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);
  useEffect(() => {
    if (!play) return;
    const t = setInterval(() => setSell((s) => Math.min(LAST, s + 1)), 170);
    return () => clearInterval(t);
  }, [play]);
  useEffect(() => { if (play && sell >= LAST) setPlay(false); }, [play, sell]);

  const on = ASSETS.filter((a) => !off.includes(a.id)), end = on.map((a) => ({ ...a, x: grown(a.id, buy, sell), rate: yearly(a.id, buy, sell) })).sort((p, q) => q.x - p.x);
  const vals = on.flatMap((a) => SERIES[a.id].slice(buy, sell + 1).map((v) => (v / SERIES[a.id][buy]) * amt)), hi = Math.max(...vals, amt * 1.02), lo = Math.min(...vals, amt);
  const X = (i: number) => r2((i / LAST) * 100);
  const y = (v: number) => r2(log ? 100 - ((Math.log(v) - Math.log(lo * 0.9)) / (Math.log(hi * 1.12) - Math.log(lo * 0.9))) * 100 : 100 - (v / (hi * 1.08)) * 100);
  const ticks = log ? [1, 2, 5, 10, 20, 50, 100].map((k) => k * amt).filter((v) => v < hi * 1.05 && v >= lo * 0.9).slice(-5) : niceTicks(0, hi * 1.02, 4).filter((v) => v > 0);

  // Drag anywhere on the chart. The nearer flag follows the finger.
  const field = useRef<HTMLDivElement>(null), held = useRef<"buy" | "sell" | null>(null);
  const at = (e: PointerEvent) => { const r = field.current!.getBoundingClientRect(); return clamp(Math.round(((e.clientX - r.left) / r.width) * LAST), 0, LAST); };
  const move = (i: number, which: "buy" | "sell") => { if (which === "buy") setBuy(clamp(i, 0, sell - 1)); else setSell(clamp(i, buy + 1, LAST)); };
  const down = (e: PointerEvent) => { setPlay(false); const i = at(e); held.current = Math.abs(i - buy) <= Math.abs(i - sell) ? "buy" : "sell"; e.currentTarget.setPointerCapture(e.pointerId); move(i, held.current); };
  const keys = (which: "buy" | "sell") => (e: KeyboardEvent) => { const d = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1, PageDown: -5, PageUp: 5 }[e.key]; if (d) { e.preventDefault(); setPlay(false); move((which === "buy" ? buy : sell) + d, which); } };
  const flag = (which: "buy" | "sell") => {
    const i = which === "buy" ? buy : sell, side = i > LAST * 0.84 ? "right" : i < LAST * 0.16 ? "left" : "mid";
    return (
      <div role="slider" tabIndex={0} aria-label={which === "buy" ? "Year you buy" : "Year you sell"} aria-valuemin={0} aria-valuemax={LAST} aria-valuenow={i} aria-valuetext={FY[i]} onKeyDown={keys(which)} className="absolute inset-y-0 w-0 outline-none group" style={{ left: `${X(i)}%` }}>
        <span className="absolute inset-y-0 -left-px w-[2px] bg-white" />
        <span className={`absolute whitespace-nowrap rounded-[6px] px-2.5 py-1.5 font-plex text-[13px] leading-[16px] font-semibold group-focus-visible:ring-2 ring-white ring-offset-2 ring-offset-[#e8edf3] ${which === "buy" ? "bottom-full mb-1" : "top-full mt-1"} ${side === "right" ? "right-[-1px]" : side === "left" ? "left-[-1px]" : "-translate-x-1/2"}`} style={{ background: which === "buy" ? "#ea580c" : "#12263f", color: "#e8edf3" }}>{which === "buy" ? "Buy" : "Sell"} {FY[i]}</span>
      </div>
    );
  };
  const lead = end.find((a) => a.id !== "prices") ?? end[0], gold = off.includes("gold") ? lead : end.find((a) => a.id === "gold")!;
  const title = `${rs(amt)} put in ${small(gold.name)} in ${fy(buy)} became ${rs(amt * gold.x)} by ${fy(sell)}`;
  const g0 = (amt / SERIES.gold[buy]) * 10, g1 = (amt / SERIES.gold[sell]) * 10;

  return (
    <Panel theme={T.storm} className="lg:col-span-12" headClass="max-w-[60ch] min-h-[108px] sm:min-h-0" deckClass="max-w-[78ch]" title={title} deck="Drag the Buy and Sell flags along the chart, or press play and watch the years go by." source={RBI} note={NOTE}>
      <div data-nopic className="flex flex-wrap items-center gap-x-6 gap-y-4 mb-12">
        <div className="flex gap-2 overflow-x-auto clip-ok max-w-full -mx-5 px-5 sm:mx-0 sm:px-0">{AMOUNTS.map(([k, t]) => <Chip key={k} th={T.storm} on={amt === +k} onClick={() => setAmt(+k)}>{t}</Chip>)}</div>
        <Switch th={T.storm} on={log} set={setLog}>Even out the growth</Switch>
      </div>
      <div className="grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-x-14 gap-y-20 items-start">
        <div>
          <div ref={field} onPointerDown={down} onPointerMove={(e) => held.current && move(at(e), held.current)} onPointerUp={() => { held.current = null; }} onPointerCancel={() => { held.current = null; }} className="relative cursor-ew-resize select-none" style={{ touchAction: "pan-y" }}>
            <Plot className="h-[300px] sm:h-[400px]" label={`${title}. ${end.map((a) => `${a.name}: ${rs(amt * a.x)}`).join(". ")}`} svg={<>
              <rect x={X(buy)} width={r2(X(sell) - X(buy))} y={0} height={100} fill="#12263f" opacity={0.07} />
              {ticks.map((v) => <Stroke key={v} d={`M0 ${y(v)}H100`} c="#12263f2e" w={1} />)}
              {on.map((a) => <Stroke key={a.id} d={line(SERIES[a.id].slice(buy, sell + 1).map((v, i) => [X(buy + i), y((v / SERIES[a.id][buy]) * amt)]))} c={a.c} w={a.id === "prices" ? 2 : 4} dash={a.id === "prices" ? "6 5" : undefined} />)}
            </>}>
              {ticks.map((v) => <At key={v} x={0} y={y(v)} className="-translate-y-[19px] font-plex text-[13px] pointer-events-none">{rs(v)}</At>)}
              {end.map((a) => <At key={a.id} x={X(sell)} y={y(a.x * amt)} className="w-3.5 h-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-[#e8edf3] pointer-events-none" style={{ background: a.c }} />)}
            </Plot>
            {flag("buy")}{flag("sell")}
          </div>
          <div className="flex justify-between font-plex text-[13px] mt-9" style={{ color: T.storm.soft }}><span>{FY[0]}</span><span className="hidden sm:inline">{FY[20]}</span><span>{FY[LAST]}</span></div>
          <div data-nopic className="flex flex-wrap items-center gap-2.5 mt-5">
            <Chip th={T.storm} on onClick={() => { if (play) return setPlay(false); if (sell >= LAST) setSell(buy + 1); setPlay(true); }}>{play ? "Pause" : "Play"}</Chip>
            {MOMENTS.map(([t, yr]) => <Chip key={t} th={T.storm} on={YEARS[buy] === yr} onClick={() => { setPlay(false); setBuy(YEARS.indexOf(yr)); setSell(LAST); }}>{t}</Chip>)}
          </div>
        </div>
        <div>
          <div data-nopic className="flex flex-wrap gap-2 mb-6">{ASSETS.map((a) => { const live = !off.includes(a.id); return <Chip key={a.id} th={T.storm} on={live} onClick={() => setOff(live ? (on.length > 1 ? [...off, a.id] : off) : off.filter((x) => x !== a.id))}><span className="w-3 h-3 rounded-full" style={{ background: a.c, boxShadow: "0 0 0 1px #e8edf355" }} />{a.name}</Chip>; })}</div>
          <ul className="relative" style={{ height: on.length * 92 }}>{ASSETS.filter((a) => on.includes(a)).map((a) => { const p = end.findIndex((e) => e.id === a.id); return <Lane key={a.id} {...a} value={amt * end[p].x} top={amt * end[0].x} x={end[p].x} rate={end[p].rate} pos={p} />; })}</ul>
          <div className="border-t border-white/25 mt-3 pt-5 grid grid-cols-2 gap-6">
            {([[g0, buy], [g1, sell]] as [number, number][]).map(([g, i]) => (
              <div key={i}><div className="h-[64px] flex items-end"><svg viewBox="0 0 280 130" style={{ width: `${r2(Math.max(5, 128 * Math.sqrt(g / Math.max(g0, g1))))}px` }} className="h-auto" aria-hidden><path d="M38 0H242L280 130H0Z" fill="#f8b48a" /><path d="M46 10H234L262 118H18Z" fill="#a63c05" /></svg></div><Mid className="mt-2 !text-[30px] !leading-[32px]">{grams(g)}</Mid><Small c="#4c5a6e">Gold that {rs(amt)} bought in {fy(i)}</Small></div>
            ))}
          </div>
        </div>
      </div>
      <Take th={T.storm} name="sankhyaiq-time-machine" title={`${title} | SankhyaIQ`} link={() => linkWith({ a: String(amt), b: FY[buy], s: FY[sell], ...(log ? { e: "1" } : {}) })} />
    </Panel>
  );
}

// Yearly return, from heavy loss to strong gain.
const STEPS = [-5, 0, 5, 10, 15], TONE = ["#ea580c", "#f8b48a", "#2360d8", "#9dbbf2", "#153f96", "#0b8f63"], WORD = ["Lost over 5%", "Lost up to 5%", "0 to 5%", "5 to 10%", "10 to 15%", "Over 15%"];
const TH = T.sand;
function Mosaic() {
  const [id, setId] = useState<Exclude<AssetId, "prices">>("gold"), [real, setReal] = useState(false), [hold, setHold] = useState(10), [cell, setCell] = useState({ b: FY.indexOf("2012-13"), h: 3 });
  const box = useRef<HTMLDivElement>(null), whole = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const read = () => {
      const h = readHash(), g = h.get("g");
      if (g !== "gold" && g !== "silver" && g !== "dollar") return;
      setId(g); setReal(h.get("p") === "1"); setHold(clamp(Math.round(+(h.get("y") ?? 10)) || 10, 1, 25));
      setTimeout(() => whole.current?.scrollIntoView({ block: "start" }), 60);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);
  const name = small(ASSETS.find((a) => a.id === id)!.name), n = LAST;
  const rate = (b: number, h: number) => { const g = yearly(id, b, b + h); return real ? ((1 + g / 100) / (1 + yearly("prices", b, b + h) / 100) - 1) * 100 : g; };
  const cells = useMemo(() => { const out: [number, number, number][] = []; for (let h = 1; h <= n; h++) for (let b = 0; b + h <= n; b++) out.push([b, h, STEPS.filter((s) => rate(b, h) >= s).length]); return out; }, [id, real]); // eslint-disable-line react-hooks/exhaustive-deps
  const { all, lost } = pairs(id, hold, real), v = rate(cell.b, cell.h), became = 10000 * (real ? grown(id, cell.b, cell.b + cell.h) / grown("prices", cell.b, cell.b + cell.h) : grown(id, cell.b, cell.b + cell.h));
  const span = hold === 1 ? "a year or more" : `${hold} years or more`, bad = real ? "fell behind rising prices" : "lost money";
  const title = lost ? `Held for ${span}, ${name} ${bad} in ${fmt(lost)} of ${fmt(all)} cases` : `Held for ${span}, ${name} never ${bad}`;
  const aim = (e: PointerEvent) => { const r = box.current!.getBoundingClientRect(), b = clamp(Math.floor(((e.clientX - r.left) / r.width) * n), 0, n - 1), h = clamp(n - Math.floor(((e.clientY - r.top) / r.height) * n), 1, n); if (b + h <= n) setCell({ b, h }); };
  const step = (e: KeyboardEvent) => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (!d) return; e.preventDefault(); const b = clamp(cell.b + d[0], 0, n - 1), h = clamp(cell.h + d[1], 1, n); if (b + h <= n) setCell({ b, h }); };
  const w = 100 / n;
  return (
    <div ref={whole} className="lg:col-span-12 scroll-mt-4"><Panel theme={TH} headClass="max-w-[60ch]" deckClass="max-w-[82ch]" title={title} deck={`Every tile is one possible purchase since ${fy(0)}, at yearly average prices. Move right for a later buying year and up for a longer wait. Move over the tiles or touch one to read it.`} source={RBI} note={`${real ? "Returns here are what is left after the rise in consumer prices. " : ""}${NOTE}`}>
      <div data-nopic className="flex flex-wrap items-center gap-x-6 gap-y-4 mb-8">
        <Segments label="What you bought" items={[["gold", "Gold"], ["silver", "Silver"], ["dollar", "Dollars"]]} v={id} set={setId} th={TH} />
        <Switch th={TH} on={real} set={setReal}>Subtract rising prices</Switch>
      </div>
      <div className="grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-x-14 gap-y-10 items-start">
        <div className="pl-7 relative">
          <p className="-ml-7 mb-2 font-plex text-[13px] font-semibold">↑ Years held</p>
          <div ref={box} tabIndex={0} role="application" aria-label="Tiles for every buying year and holding period. Use the arrow keys to move." onKeyDown={step} onPointerDown={aim} onPointerMove={aim} className="relative cursor-crosshair rounded-[4px]" style={{ touchAction: "pan-y" }}>
            <Plot className="aspect-square sm:aspect-[7/5]" label={title} svg={<>
              {cells.map(([b, h, t]) => <rect key={`${b}-${h}`} x={r2(b * w)} y={r2(100 - h * w)} width={r2(w * 0.9)} height={r2(w * 0.88)} fill={TONE[t]} opacity={h < hold ? 0.35 : 1} style={{ transition: "fill .4s, opacity .3s" }} />)}
              <Stroke d={`M0 ${r2(100 - (hold - 1) * w)}H${r2(100 - (hold - 1) * w)}`} c="#12263f" w={2} />
              <rect x={r2(cell.b * w)} y={r2(100 - cell.h * w)} width={r2(w * 0.9)} height={r2(w * 0.88)} fill="none" stroke="#12263f" strokeWidth={4} vectorEffect="non-scaling-stroke" />
            </>}>
              {[10, 20, 30, 40].map((h) => <At key={h} x={0} y={100 - (h - 0.5) * w} className="-translate-x-full -translate-y-1/2 pr-1.5 font-plex text-[13px]">{h}</At>)}
            </Plot>
          </div>
          <div className="flex justify-between font-plex text-[13px] mt-2"><span>{FY[0]}</span><span className="font-semibold">Year bought</span><span>{FY[LAST - 1]}</span></div>
        </div>
        <div>
          <div className="rounded-[6px] p-5 sm:p-6 min-h-[150px]" style={{ background: v < 0 ? "#ea580c" : "#2360d8", color: "#ffffff", transition: "background .3s" }} aria-live="polite">
            <Small>Bought in {FY[cell.b]}, sold in {FY[cell.b + cell.h]}</Small>
            <Mid className="mt-2">{v < 0 ? "Lost" : "Gained"} {fmt(Math.abs(v), 1)}% a year</Mid>
            <p className="font-plex text-[15px] leading-6 mt-3">Rs 10,000 became {rs(became)}{real ? " in the money of the buying year" : ""}, over {cell.h} {cell.h === 1 ? "year" : "years"}.</p>
          </div>
          <div data-nopic className="mt-7">
            <label htmlFor="tm-hold" className="flex justify-between items-baseline"><Name>Count waits of at least</Name><span className="font-playfair text-[26px] leading-none">{hold} {hold === 1 ? "year" : "years"}</span></label>
            <input id="tm-hold" type="range" min={1} max={25} value={hold} onChange={(e) => setHold(+e.target.value)} className="w-full h-9 cursor-pointer" style={{ accentColor: "#2360d8" }} />
          </div>
          <div className="mt-6"><Label th={TH}>Change in value a year</Label><ul className="grid grid-cols-2 gap-x-5 gap-y-2 font-plex text-[15px] leading-5">{TONE.map((c, i) => <li key={c} className="flex items-center gap-2.5"><span className="w-5 h-5 rounded-[3px] shrink-0" style={{ background: c }} />{WORD[i]}</li>)}</ul></div>
        </div>
      </div>
      <Take th={TH} name={`sankhyaiq-every-${id}-purchase`} title={`${title} | SankhyaIQ`} link={() => linkWith({ g: id, y: String(hold), ...(real ? { p: "1" } : {}) })} />
    </Panel></div>
  );
}

export default function TimeMachine() {
  return (
    <Grid>
      <Machine />
      <Mosaic />
      <div className="lg:col-span-12 pt-4">
        <Numbers note="Gold is for 10 grams and silver for one kilogram, in rupees. The last column sets prices in 1985 at 100." columns={["Year", "Gold", "Silver", "One dollar, Rs", "Consumer prices"]} rows={FY.map((f, i) => [f, SERIES.gold[i], SERIES.silver[i], fmt(SERIES.dollar[i], 2), fmt(SERIES.prices[i], 0)]).reverse()} />
      </div>
    </Grid>
  );
}
