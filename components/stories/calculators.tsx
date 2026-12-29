"use client";
import { useId, useState, type ReactNode } from "react";
import { T } from "@/components/stage/themes";
import { Mid, Name, Small, fmt, r2 } from "@/components/stage/kit";
import type { PanelTheme } from "@/components/stage/Panel";
import StoryPanel from "./StoryPanel";

export const inr = (n: number) => (n >= 1e7 ? `Rs ${fmt(n / 1e7, 2)} crore` : n >= 1e5 ? `Rs ${fmt(n / 1e5, 2)} lakh` : `Rs ${fmt(Math.round(n))}`);
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

export function Slide({ label, v, set, min, max, step, show, c }: { label: string; v: number; set: (n: number) => void; min: number; max: number; step: number; show: string; c: string }) {
  const id = useId();
  return (
    <div>
      <div className="flex justify-between items-baseline gap-3"><label htmlFor={id} className="font-plex text-[15px] font-semibold">{label}</label><output htmlFor={id} className="font-playfair text-[26px] leading-none whitespace-nowrap">{show}</output></div>
      <input id={id} type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(clamp(+e.target.value, min, max))} className="w-full h-8 cursor-pointer" style={{ accentColor: c }} />
    </div>
  );
}
export function Pick<K extends string>({ label, items, v, set, th }: { label: string; items: [K, string][]; v: K; set: (k: K) => void; th: PanelTheme }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {items.map(([k, t]) => <button key={k} type="button" aria-pressed={v === k} onClick={() => set(k)} className="font-plex text-[15px] rounded-full px-4 py-2 border" style={v === k ? { background: th.ink, color: th.ground, borderColor: th.ink } : { borderColor: `${th.ink}66`, color: th.ink }}>{t}</button>)}
    </div>
  );
}
export const Row = ({ controls, children }: { controls: ReactNode; children: ReactNode }) => <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10"><div className="space-y-5">{controls}</div><div aria-live="polite">{children}</div></div>;

/* Income tax, 2026-27. Kept to taxable income of Rs 50 lakh, below which no surcharge applies. */
const slab = (x: number, s: [number, number][]) => s.reduce((t, [from, rate], i) => t + Math.max(0, Math.min(x, s[i + 1]?.[0] ?? Infinity) - from) * rate, 0);
export function newTax(salary: number) {
  const x = Math.max(0, salary - 75000);
  let t = slab(x, [[0, 0], [4e5, 0.05], [8e5, 0.1], [12e5, 0.15], [16e5, 0.2], [20e5, 0.25], [24e5, 0.3]]);
  t = x <= 12e5 ? 0 : Math.min(t, x - 12e5);
  return t * 1.04;
}
export function oldTax(salary: number, ded: number) {
  const x = Math.max(0, salary - 50000 - ded);
  const t = slab(x, [[0, 0], [2.5e5, 0.05], [5e5, 0.2], [10e5, 0.3]]);
  return (x <= 5e5 ? 0 : t) * 1.04;
}
export function TaxCalculator() {
  const [s, setS] = useState(1500000), [d, setD] = useState(200000);
  const n = newTax(s), o = oldTax(s, d), best = Math.abs(n - o) < 1 ? null : n < o ? "new" : "old", m = Math.max(n, o, 1);
  return (
    <StoryPanel theme={T.lilac} title="Which tax regime costs you less?" deck="Set your yearly salary and the deductions you could claim in the old regime, such as 80C, health insurance and house rent." source="Income Tax Department slabs for 2026-27. Calculated by SankhyaIQ." note="For a resident salaried person under 60, with taxable income up to Rs 50 lakh and no capital gains. Includes the rebate, marginal relief just above Rs 12 lakh and the 4% cess. An estimate, not tax advice.">
      <Row controls={<><Slide c="#2360d8" label="Salary in a year" v={s} set={setS} min={300000} max={5000000} step={25000} show={inr(s)} /><Slide c="#2360d8" label="Old regime deductions" v={d} set={setD} min={0} max={1000000} step={10000} show={inr(d)} /><Small>The standard deduction is already included: Rs 75,000 in the new regime and Rs 50,000 in the old one.</Small></>}>
        <Mid>{best ? `The ${best} regime saves ${inr(Math.abs(n - o))}` : n < 1 ? "No tax in either regime" : "Both cost the same"}</Mid>
        {([["New regime", n, "#2360d8"], ["Old regime", o, "#ea580c"]] as [string, number, string][]).map(([t, v, c]) => (
          <div key={t} className="mt-6"><div className="flex justify-between items-baseline"><Name>{t}</Name><span className="font-playfair text-[32px] leading-none">{inr(v)}</span></div><div className="h-10 mt-2 rounded-r-full" style={{ width: `${r2(Math.max(0.6, (v / m) * 100))}%`, background: c }} /><Small className="mt-1">{fmt((v / s) * 100, 1)}% of salary</Small></div>
        ))}
      </Row>
    </StoryPanel>
  );
}
export function TaxTable() {
  const S = [8, 10, 12, 12.75, 13, 15, 18, 20, 25, 30, 40, 50].map((l) => l * 1e5);
  return (
    <div className="not-prose my-8 overflow-auto border-y border-hair"><table className="w-full font-plex text-[14px] sm:text-[15px] leading-5 text-left border-collapse"><caption className="text-left font-semibold text-navy py-3"><span className="block max-w-[82vw]">Income tax on common salaries, 2026-27, with cess</span></caption><thead><tr>{["Salary in a year", "New regime", "Old regime, Rs 2 lakh of deductions", "Old regime, Rs 4 lakh of deductions"].map((c, i) => <th key={c} scope="col" className={`py-2.5 pr-4 align-bottom ${i ? "text-right" : ""}`}>{c}</th>)}</tr></thead><tbody>{S.map((s) => <tr key={s} className="border-t border-hair"><th scope="row" className="py-2 pr-4 font-normal whitespace-nowrap">Rs {fmt(s)}</th>{[newTax(s), oldTax(s, 2e5), oldTax(s, 4e5)].map((v, i) => <td key={i} className="py-2 pr-4 text-right tabular-nums">{v < 1 ? "Nil" : fmt(Math.round(v))}</td>)}</tr>)}</tbody></table></div>
  );
}

/* PPF and Sukanya Samriddhi */
export function SavingsCalculator() {
  const [k, setK] = useState<"ppf" | "ssy">("ppf"), [a, setA] = useState(150000);
  const r = k === "ppf" ? 0.071 : 0.082, yrs = k === "ppf" ? 15 : 21;
  let b = 0; const pts: [number, number][] = [];
  for (let y = 1; y <= yrs; y++) { const dep = y <= 15 ? a : 0; b = (b + dep) * (1 + r); pts.push([a * Math.min(y, 15), b]); }
  const max = pts[pts.length - 1][1];
  return (
    <StoryPanel theme={T.mint} title="See what a yearly deposit grows into" deck="Pick a scheme and a deposit. Dark bars are your money. Orange is interest." source="Rates for October to December 2026. Calculated by SankhyaIQ." note="Assumes one deposit at the start of each year and today's rate for the whole term. The government reviews the rate every quarter, so the final amount will differ.">
      <Row controls={<><Pick th={T.mint} label="Scheme" items={[["ppf", "PPF, 7.1%"], ["ssy", "Sukanya, 8.2%"]]} v={k} set={setK} /><Slide c="#12263f" label="Deposit in a year" v={a} set={setA} min={k === "ppf" ? 500 : 500} max={150000} step={500} show={inr(a)} /><Small>{k === "ppf" ? "Deposits for 15 years, then the account matures." : "Deposits for 15 years. The account matures 21 years after it opens."}</Small></>}>
        <Mid>{inr(max)}</Mid><Name>after {yrs} years, from {inr(a * 15)} deposited</Name>
        <div className="flex items-end gap-[3px] h-[240px] mt-6">{pts.map(([p, t], i) => <div key={i} className="flex-1 flex flex-col justify-end h-full" data-tip={`${inr(t)}|End of year ${i + 1}|${inr(p)} deposited`}><div style={{ height: `${r2(((t - p) / max) * 100)}%`, background: "#ea580c" }} /><div style={{ height: `${r2((p / max) * 100)}%`, background: "#12263f" }} /></div>)}</div>
        <div className="flex justify-between font-plex text-[13px] pt-2"><span>Year 1</span><span>Year {yrs}</span></div>
      </Row>
    </StoryPanel>
  );
}

/* SIP and EMI */
export const sipValue = (m: number, rate: number, y: number) => { const i = rate / 1200, n = y * 12; return i ? m * ((Math.pow(1 + i, n) - 1) / i) * (1 + i) : m * n; };
export const emi = (p: number, rate: number, y: number) => { const i = rate / 1200, n = y * 12; return i ? (p * i * Math.pow(1 + i, n)) / (Math.pow(1 + i, n) - 1) : p / n; };
export function SipCalculator() {
  const [m, setM] = useState(10000), [r, setR] = useState(12), [y, setY] = useState(20);
  const v = sipValue(m, r, y), inv = m * 12 * y;
  const pts = Array.from({ length: y }, (_, i) => [m * 12 * (i + 1), sipValue(m, r, i + 1)] as const);
  return (
    <StoryPanel theme={T.forest} title="SIP calculator: small sums, long years" deck="Green is what you put in. Yellow is growth. Watch how late the growth arrives." source="Standard SIP formula with monthly compounding. Calculated by SankhyaIQ." note="The return is your own assumption. Mutual fund returns are not fixed and can be negative. This is arithmetic, not investment advice.">
      <Row controls={<><Slide c="#ea580c" label="Every month" v={m} set={setM} min={500} max={100000} step={500} show={`Rs ${fmt(m)}`} /><Slide c="#ea580c" label="Assumed return a year" v={r} set={setR} min={1} max={20} step={0.5} show={`${fmt(r, r % 1 ? 1 : 0)}%`} /><Slide c="#ea580c" label="Years" v={y} set={setY} min={1} max={40} step={1} show={`${y}`} /></>}>
        <Mid>{inr(v)}</Mid><Name>from {inr(inv)} invested. Growth is {fmt(((v - inv) / v) * 100)}% of the total</Name>
        <div className="flex items-end gap-[2px] h-[240px] mt-6">{pts.map(([p, t], i) => <div key={i} className="flex-1 flex flex-col justify-end h-full" data-tip={`${inr(t)}|After ${i + 1} ${i ? "years" : "year"}|${inr(p)} invested`}><div style={{ height: `${r2(((t - p) / v) * 100)}%`, background: "#ea580c" }} /><div style={{ height: `${r2((p / v) * 100)}%`, background: "#0b8f63" }} /></div>)}</div>
        <div className="flex justify-between font-plex text-[13px] pt-2"><span>Year 1</span><span>Year {y}</span></div>
      </Row>
    </StoryPanel>
  );
}
export function EmiCalculator() {
  const [p, setP] = useState(5000000), [r, setR] = useState(8.5), [y, setY] = useState(20);
  const e = emi(p, r, y), total = e * y * 12, i = total - p;
  const bal: number[] = []; let b = p; for (let k = 1; k <= y * 12; k++) { b = b * (1 + r / 1200) - e; if (k % 12 === 0) bal.push(Math.max(0, b)); }
  const intr = bal.map((q, k) => { const paid = (k ? bal[k - 1] : p) - q; return e * 12 - paid; });
  return (
    <StoryPanel theme={T.coral} title="EMI calculator: see where each year's payment goes" deck="Dark is interest paid to the bank. White is loan repaid. Early years are mostly interest." source="Standard reducing balance formula. Calculated by SankhyaIQ." note="Assumes a fixed rate for the full term, without fees or prepayments. Your lender's schedule is final.">
      <Row controls={<><Slide c="#2360d8" label="Loan amount" v={p} set={setP} min={50000} max={20000000} step={50000} show={inr(p)} /><Slide c="#2360d8" label="Interest rate a year" v={r} set={setR} min={5} max={20} step={0.1} show={`${fmt(r, 1)}%`} /><Slide c="#2360d8" label="Years" v={y} set={setY} min={1} max={30} step={1} show={`${y}`} /></>}>
        <Mid>Rs {fmt(Math.round(e))} a month</Mid><Name>{inr(total)} in all, of which {inr(i)} is interest</Name>
        <div className="flex items-end gap-[2px] h-[240px] mt-6">{intr.map((q, k) => <div key={k} className="flex-1 flex flex-col justify-end h-full" data-tip={`Year ${k + 1}|Interest ${inr(q)}|Loan repaid ${inr(e * 12 - q)}`}><div style={{ height: `${r2((1 - q / (e * 12)) * 100)}%`, background: "#ffffff" }} /><div style={{ height: `${r2((q / (e * 12)) * 100)}%`, background: "#12263f" }} /></div>)}</div>
        <div className="flex justify-between font-plex text-[13px] pt-2"><span>Year 1</span><span>Year {y}</span></div>
      </Row>
    </StoryPanel>
  );
}

/* Running cost */
const CITY: [string, number][] = [["Delhi", 102.12], ["Mumbai", 111.21], ["Kolkata", 113.51], ["Chennai", 107.76], ["Bengaluru", 111.68], ["Hyderabad", 116.15], ["Jaipur", 113.19]];
export function RunningCost() {
  const [kind, setKind] = useState<"car" | "two">("car"), [city, setCity] = useState("Mumbai"), [km, setKm] = useState(40), [kmpl, setKmpl] = useState(15), [wh, setWh] = useState(150), [tar, setTar] = useState(8);
  const price = CITY.find((c) => c[0] === city)![1], pc = price / kmpl, ec = ((wh / 1000) * tar) / 0.88, yr = km * 365, mx = Math.max(pc, ec);
  const swap = (k: "car" | "two") => { setKind(k); if (k === "car") { setKmpl(15); setWh(150); } else { setKmpl(45); setWh(30); } };
  return (
    <StoryPanel theme={T.lime} title="Petrol or electric: what does each kilometre cost you?" deck="Start with your city, then set your own mileage and power tariff. The starting values are examples, not averages." source="Petrol prices on 24 December 2026 from Newstrack. Calculated by SankhyaIQ." note="Fuel and charging only. Adds 12% for energy lost while charging. Leaves out purchase price, insurance, servicing and battery wear.">
      <Row controls={<>
        <Pick th={T.lime} label="Vehicle" items={[["car", "Car"], ["two", "Scooter or bike"]]} v={kind} set={swap} />
        <Pick th={T.lime} label="City" items={CITY.map(([c]) => [c, c] as [string, string])} v={city} set={setCity} />
        <Slide c="#12263f" label="Distance in a day" v={km} set={setKm} min={5} max={200} step={5} show={`${km} km`} />
        <Slide c="#12263f" label="Petrol mileage" v={kmpl} set={setKmpl} min={6} max={80} step={1} show={`${kmpl} km a litre`} />
        <Slide c="#12263f" label="Electric use" v={wh} set={setWh} min={15} max={250} step={5} show={`${wh} Wh a km`} />
        <Slide c="#12263f" label="Power tariff" v={tar} set={setTar} min={3} max={25} step={0.5} show={`Rs ${fmt(tar, tar % 1 ? 1 : 0)} a unit`} />
      </>}>
        <Mid>{pc > ec ? `Electric saves ${inr((pc - ec) * yr)} a year` : `Petrol saves ${inr((ec - pc) * yr)} a year`}</Mid>
        {([["Petrol", pc, "#ea580c"], ["Electric", ec, "#2360d8"]] as [string, number, string][]).map(([t, v, c]) => <div key={t} className="mt-7"><div className="flex justify-between items-baseline"><Name>{t}</Name><span className="font-playfair text-[32px] leading-none">Rs {fmt(v, 2)} a km</span></div><div className="h-14 mt-2 rounded-r-full" style={{ width: `${r2((v / mx) * 100)}%`, background: c }} /><Small className="mt-1">Rs {fmt(Math.round(v * km * 30))} for 30 days</Small></div>)}
      </Row>
    </StoryPanel>
  );
}

/* PM2.5 to AQI, using CPCB breakpoints */
const BP: [number, number, number, number, string, string, string][] = [[0, 30, 0, 50, "Good", "#0b8f63", "Minimal impact"], [30, 60, 51, 100, "Satisfactory", "#8fd0b7", "Minor breathing discomfort for sensitive people"], [60, 90, 101, 200, "Moderate", "#ea580c", "Breathing discomfort for people with lung or heart disease, children and older adults"], [90, 120, 201, 300, "Poor", "#f8b48a", "Breathing discomfort for most people on long exposure"], [120, 250, 301, 400, "Very poor", "#a63c05", "Respiratory illness on long exposure"], [250, 380, 401, 500, "Severe", "#2360d8", "Affects healthy people and seriously affects those with existing disease"]];
export function AqiConverter() {
  const [v, setV] = useState(96);
  const b = BP.find((q) => v <= q[1]) ?? BP[5], aqi = Math.min(500, Math.round(b[2] + ((Math.min(v, b[1]) - b[0]) / (b[1] - b[0])) * (b[3] - b[2])));
  const dark = b[4] === "Good" || b[4] === "Very poor" || b[4] === "Severe";
  return (
    <StoryPanel theme={T.storm} title="Turn a PM2.5 reading into India's AQI" deck="Move the slider to a 24 hour PM2.5 reading. The scale has six bands." source="Central Pollution Control Board, National Air Quality Index breakpoints. Calculated by SankhyaIQ." note="The published AQI takes the worst of up to eight pollutants, so it can be higher than the PM2.5 value alone.">
      <Row controls={<><Slide c="#ea580c" label="PM2.5, 24 hour average" v={v} set={setV} min={0} max={380} step={1} show={`${v} µg/m³`} /><p className="font-plex text-[15px] leading-6">{b[6]}.</p></>}>
        <div className="p-6 rounded-[6px]" style={{ background: b[5], color: dark ? "#12263f" : "#e8edf3" }}><p className="font-playfair text-[96px] leading-[88px]">{aqi}</p><p className="font-plex text-[20px] font-semibold mt-2">{b[4]}</p></div>
        <div className="flex mt-5 h-6" aria-hidden>{BP.map((q) => <div key={q[4]} className="flex-1" style={{ background: q[5], outline: q === b ? "3px solid #12263f" : undefined, zIndex: q === b ? 1 : 0 }} />)}</div>
        <div className="flex font-plex text-[13px] pt-2">{BP.map((q) => <span key={q[4]} className="flex-1">{q[2]}</span>)}</div>
      </Row>
    </StoryPanel>
  );
}
