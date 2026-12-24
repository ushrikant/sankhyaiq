import metals from "@/data/gold-silver-rbi.json";
import states from "@/data/states.json";
import shapes from "@/data/india-states.json";
import eclipse from "@/data/eclipse-2027.json";
import { T } from "@/components/stage/themes";
import { At, Bands, DROP, Field, Keys, Mid, Name, PERSON, Plot, Small, Stroke, area, fmt, line, r2, rnd, scale, signed } from "@/components/stage/kit";
import StoryPanel from "./StoryPanel";

// Graphics for the most searched subjects, added 24 December 2026.
type M = [string, number, number];
const ROWS = metals as M[];
const RBI = "Reserve Bank of India, Handbook of Statistics on the Indian Economy. Yearly average prices in Mumbai.";
const serif = { fontFamily: "var(--font-playfair)" };

// A table that is always open, so readers and search engines both see the numbers.
export function OpenTable({ caption, columns, rows, tall }: { caption: string; columns: string[]; rows: (string | number)[][]; tall?: boolean }) {
  return (
    <div className={`not-prose my-8 overflow-auto border-y border-hair ${tall ? "max-h-[34rem]" : ""}`} tabIndex={0} role="region" aria-label={caption}>
      <table className="w-full font-plex text-[14px] sm:text-[15px] leading-5 text-left border-collapse">
        <caption className="text-left font-semibold text-navy py-3"><span className="block max-w-[82vw]">{caption}</span></caption>
        <thead className="sticky top-0 bg-paper"><tr>{columns.map((c, i) => <th key={c} scope="col" className={`py-2.5 pr-4 font-semibold align-bottom ${i ? "text-right" : ""}`}>{c}</th>)}</tr></thead>
        <tbody>
          {rows.map((r, k) => (
            <tr key={k} className="border-t border-hair">
              {r.map((c, i) => (i ? <td key={i} className={`py-2 pr-3 sm:pr-4 text-right tabular-nums ${typeof c === "number" || c.length < 13 ? "whitespace-nowrap" : ""}`}>{typeof c === "number" ? c.toLocaleString("en-IN") : c}</td> : <th key={i} scope="row" className="py-2 pr-4 font-normal text-left">{c}</th>))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* Gold */
export function GoldTower() {
  const n = ROWS.length, y = scale(0, 125000, 100, 0), w = 100 / n;
  return (
    <StoryPanel theme={T.plum} title="Gold cost Rs 2,125 in 1985-86. It averaged Rs 1,18,421 in 2025-26" deck="Average price of 10 grams of standard gold in each financial year. Touch any bar for its number." source={RBI}>
      <Plot className="h-[340px] sm:h-[480px] mb-8" label="Gold price per 10 grams by financial year, 1985-86 to 2025-26" svg={<>
        {[25000, 50000, 75000, 100000].map((v) => <Stroke key={v} d={`M0 ${y(v)}H100`} c="#ffffff2e" w={1} />)}
        {ROWS.map(([f, g], i) => <rect key={f} x={r2(i * w + w * 0.1)} width={r2(w * 0.8)} y={y(g)} height={r2(100 - y(g))} fill={i === n - 1 ? "#ffd23f" : "#ffb238"} opacity={0.55 + (0.45 * i) / n} />)}
      </>}>
        {[25000, 50000, 75000, 100000].map((v) => <At key={v} x={0} y={y(v)} className="-translate-y-[20px] font-plex text-[13px]">Rs {fmt(v)}</At>)}
        {["1985-86", "1995-96", "2005-06", "2015-16", "2025-26"].map((f, k) => <At key={f} x={(ROWS.findIndex((r) => r[0] === f) + 0.5) * w} y={100} className={`pt-2 font-plex text-[13px] whitespace-nowrap ${k % 2 ? "hidden sm:block" : ""} ${k === 0 ? "-ml-1" : k === 4 ? "-translate-x-[88%]" : "-translate-x-1/2"}`}>{f}</At>)}
        <Bands colour="#fff" items={ROWS.map(([f, g], i) => ({ x: (i + 0.5) * w, tip: `Rs ${fmt(g)}|Average for 10 grams, ${f}${i ? `|${signed((g / ROWS[i - 1][1] - 1) * 100, 1)}% on the year before` : ""}` }))} />
      </Plot>
    </StoryPanel>
  );
}
export function GoldForALakh() {
  const Y = ["1985-86", "1995-96", "2005-06", "2015-16", "2025-26"].map((f) => { const r = ROWS.find((x) => x[0] === f)!; return { f, g: 1e6 / r[1] }; });
  const max = Y[0].g;
  return (
    <StoryPanel theme={T.marigold} title="What Rs 1 lakh of gold used to weigh" deck="The gold that Rs 1,00,000 bought at each year's average price. The area of each bar follows its weight." source={RBI} note="Before tax and making charges.">
      <div className="flex flex-wrap items-end gap-x-8 gap-y-8">
        {Y.map(({ f, g }) => { const s = Math.sqrt(g / max); return (
          <div key={f} data-tip={`${fmt(g, 1)} grams|For Rs 1 lakh in ${f}`}>
            <svg viewBox="0 0 280 130" style={{ width: `${r2(Math.max(280 * s, 10))}px`, maxWidth: "80vw" }} className="h-auto block" aria-hidden><path d="M38 0H242L280 130H0Z" fill="#a8590a" /><path d="M46 10H234L262 118H18Z" fill="#fff0b8" /><path d="M46 10H234L240 34H40Z" fill="#ffffff" /></svg>
            <p className="font-playfair text-[34px] sm:text-[44px] leading-none mt-3">{fmt(g, g < 100 ? 1 : 0)} g</p><Name>{f}</Name>
          </div>
        ); })}
      </div>
    </StoryPanel>
  );
}
export const GoldTable = () => <OpenTable tall caption="Gold price in India by year, Rs per 10 grams (RBI average, Mumbai)" columns={["Financial year", "Gold, Rs per 10 g", "Change"]} rows={[...ROWS].reverse().map((r, k, a) => [r[0], r[1], a[k + 1] ? `${signed((r[1] / a[k + 1][1] - 1) * 100, 1)}%` : "n/a"])} />;

/* Silver */
export function SilverPeak() {
  const n = ROWS.length, x = scale(0, n - 1, 0, 100), y = scale(0, 172000, 100, 0);
  const p = ROWS.map((r, i) => [x(i), y(r[2])] as [number, number]);
  return (
    <StoryPanel theme={T.storm} title="Silver spent 20 years under Rs 13,000 a kilo, then took off" deck="Average price of one kilogram of silver in each financial year, in rupees." source={RBI}>
      <Plot className="h-[340px] sm:h-[480px] mb-8" label="Silver price per kilogram by financial year, 1985-86 to 2025-26" svg={<>
        {[50000, 100000, 150000].map((v) => <Stroke key={v} d={`M0 ${y(v)}H100`} c="#ffffff2e" w={1} />)}
        <path d={area(p)} fill="#aeb8ff" /><Stroke d={line(p)} c="#ffffff" w={4} />
      </>}>
        {[50000, 100000, 150000].map((v) => <At key={v} x={0} y={y(v)} className="-translate-y-[20px] font-plex text-[13px]">Rs {fmt(v)}</At>)}
        <At x={x(26)} y={y(57316)} className="-translate-x-1/2 -translate-y-[58px] text-center whitespace-nowrap"><Name>Rs 57,316</Name><Small>2011-12</Small></At>
        <At x={100} y={y(162672)} className="-translate-x-full -translate-y-1 pr-5 sm:pr-8 text-right whitespace-nowrap"><Mid className="!text-[27px] !leading-[28px] sm:!text-[50px] sm:!leading-[48px]">Rs 1,62,672</Mid><Name>2025-26</Name></At>
        {[0, 10, 20, 30, 40].map((i, k) => <At key={i} x={x(i)} y={100} className={`pt-2 font-plex text-[13px] whitespace-nowrap ${k % 2 ? "hidden sm:block" : ""} ${k === 0 ? "" : k === 4 ? "-translate-x-full" : "-translate-x-1/2"}`}>{ROWS[i][0]}</At>)}
        <Bands colour="#15135c" items={ROWS.map((r, i) => ({ x: x(i), tip: `Rs ${fmt(r[2])}|Average for 1 kg, ${r[0]}` }))} />
      </Plot>
    </StoryPanel>
  );
}
export function MetalSwings() {
  const d = ROWS.slice(1).map((r, i) => ({ f: r[0], g: (r[1] / ROWS[i][1] - 1) * 100, s: (r[2] / ROWS[i][2] - 1) * 100 }));
  const x = scale(0, d.length - 1, 2, 98), y = scale(-25, 90, 100, 0);
  return (
    <StoryPanel theme={T.sky} title="Silver swings harder than gold, both ways" deck="Change in the yearly average price from one financial year to the next. Above the line is a gain." source={RBI} note="Changes are worked out by SankhyaIQ from the yearly averages.">
      <Keys className="mb-5" items={[{ c: "#a8590a", t: "Gold" }, { c: "#1438c8", t: "Silver" }]} />
      <Plot className="h-[340px] sm:h-[440px] mb-8" label="Yearly change in gold and silver prices" svg={<>
        <Stroke d={`M0 ${y(0)}H100`} c="#0b2350" w={2} />
        {[25, 50, 75].map((v) => <Stroke key={v} d={`M0 ${y(v)}H100`} c="#0b235033" w={1} />)}
        {d.map((r, i) => <Stroke key={r.f} d={`M${x(i)} ${y(r.g)}V${y(r.s)}`} c="#0b235066" w={3} />)}
      </>}>
        {[25, 50, 75].map((v) => <At key={v} x={0} y={y(v)} className="-translate-y-[20px] font-plex text-[13px]">+{v}%</At>)}
        {d.map((r, i) => [["#1438c8", r.s], ["#a8590a", r.g]].map(([c, v]) => <At key={r.f + c} x={x(i)} y={y(v as number)} className="w-2.5 h-2.5 sm:w-4 sm:h-4 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: c as string }} />))}
        {[0, 13, 26, 39].map((i, k) => <At key={i} x={x(i)} y={100} className={`pt-2 font-plex text-[13px] whitespace-nowrap ${k === 0 ? "" : k === 3 ? "-translate-x-full" : "-translate-x-1/2"}`}>{d[i].f}</At>)}
        <Bands colour="#0b2350" items={d.map((r, i) => ({ x: x(i), tip: `${r.f}|Gold ${signed(r.g, 1)}%|Silver ${signed(r.s, 1)}%` }))} />
      </Plot>
    </StoryPanel>
  );
}
export const SilverTable = () => <OpenTable tall caption="Silver price in India by year, Rs per kg (RBI average, Mumbai)" columns={["Financial year", "Silver, Rs per kg", "Change", "Kilos of silver that equal 1 kg of gold"]} rows={[...ROWS].reverse().map((r, k, a) => [r[0], r[2], a[k + 1] ? `${signed((r[2] / a[k + 1][2] - 1) * 100, 1)}%` : "n/a", Math.round((r[1] * 100) / r[2])])} />;

/* Income tax */
const SLABS: [string, number, number][] = [["Up to 4 lakh", 0, 4], ["4 to 8 lakh", 5, 4], ["8 to 12 lakh", 10, 4], ["12 to 16 lakh", 15, 4], ["16 to 20 lakh", 20, 4], ["20 to 24 lakh", 25, 4], ["Above 24 lakh", 30, 4]];
export function TaxStairs() {
  const C = ["#b9f0cd", "#7fe0d3", "#8adcf0", "#ffd23f", "#ffb238", "#ff8b73", "#ff5d73"];
  return (
    <StoryPanel theme={T.cobalt} title="Each step taxes only the income that stands on it" deck="Slabs in the new regime for 2026-27. Crossing into a higher slab does not raise the tax on the income below it." source="Income Tax Department. Income-tax Act 2025, section 202." note="Before the rebate, standard deduction and 4% cess.">
      <div className="hidden sm:flex items-end h-[380px]">
        {SLABS.map(([n, r], i) => (
          <div key={n} className="flex-1 flex flex-col justify-end h-full" data-tip={`${r ? `${r}%` : "No tax"}|On income ${n.toLowerCase()}`}>
            <p className="font-playfair text-[44px] leading-none pb-2 pl-2">{r ? `${r}%` : "Nil"}</p>
            <div className="px-2 pt-2" style={{ background: C[i], height: `${8 + (r / 30) * 72}%`, color: "#0b2350" }} />
            <Name className="pt-3 pl-2">{n}</Name>
          </div>
        ))}
      </div>
      <ul className="sm:hidden space-y-1.5">{SLABS.map(([n, r], i) => <li key={n} className="flex items-center gap-3"><span className="h-11 shrink-0" style={{ background: C[i], width: `${6 + (r / 30) * 40}%` }} /><span className="font-playfair text-[28px] leading-none w-14">{r ? `${r}%` : "Nil"}</span><Name>{n}</Name></li>)}</ul>
    </StoryPanel>
  );
}

/* Savings */
const SCHEMES: [string, number, string][] = [["Sukanya Samriddhi", 8.2, "For a girl under 10"], ["Senior Citizens Savings", 8.2, "Age 60 and above"], ["National Savings Certificate", 7.7, "Five years"], ["Kisan Vikas Patra", 7.5, "Doubles in 115 months"], ["Post Office Monthly Income", 7.4, "Paid every month"], ["Public Provident Fund", 7.1, "15 years"]];
export function SavingsJars() {
  const C = ["#e8263c", "#1438c8", "#ff7a2f", "#0c3b2e", "#a51c30", "#6a2be0"];
  return (
    <StoryPanel theme={T.sand} title="What Rs 100 earns in one year" deck="Yearly interest rates on government small savings for October to December 2026. Each coin is Re 1 of interest and the last coin is cut to size." source="Ministry of Finance rates for October to December 2026, as reported by Upstox, Paisa Reality and Money n Wealth.">
      <ul className="grid sm:grid-cols-2 gap-x-12 gap-y-7">
        {SCHEMES.map(([n, r, w], i) => (
          <li key={n} data-tip={`${fmt(r, 1)}%|${n}|${w}`}>
            <div className="flex items-baseline justify-between gap-3"><Name>{n}</Name><span className="font-playfair text-[38px] leading-none">{fmt(r, 1)}%</span></div>
            <svg viewBox="0 0 360 40" className="w-full h-auto mt-2" aria-hidden>{Array.from({ length: 9 }, (_, k) => { const f = Math.max(0, Math.min(1, r - k)); return <g key={k}><circle cx={20 + k * 40} cy="20" r="18" fill="#ffffff" opacity=".55" />{f > 0 && <><clipPath id={`j${i}${k}`}><rect x={k * 40 + 2} y="0" width={r2(36 * f)} height="40" /></clipPath><circle cx={20 + k * 40} cy="20" r="18" fill={C[i]} clipPath={`url(#j${i}${k})`} /></>}</g>; })}</svg>
            <Small className="mt-1">{w}</Small>
          </li>
        ))}
      </ul>
    </StoryPanel>
  );
}

/* UPI limits */
export function UpiCaps() {
  const L: [string, number, string][] = [["Verified merchants in set categories", 5, "Tax, insurance, travel, hospitals, education, investments"], ["Anyone else", 1, "People and ordinary shops"]];
  return (
    <StoryPanel theme={T.lagoon} title="Rs 1 lakh to a friend. Rs 5 lakh to the tax office" deck="The most that one UPI payment can carry. The area of each circle follows the limit." source="NPCI limits in force since 15 September 2025, as set out by PhonePe Business and Journalist Today." note="Your bank or app can set a lower limit.">
      <div className="grid sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] gap-10 items-end">
        {L.map(([n, v, w], i) => (
          <div key={n} data-tip={`Rs ${v} lakh|${n}`}>
            <div className="rounded-full aspect-square flex items-center justify-center" style={{ width: i ? `${r2(100 * Math.sqrt(1 / 5) * 1.33)}%` : "min(100%,400px)", maxWidth: i ? r2(400 * Math.sqrt(1 / 5)) : 400, background: i ? "#e8263c" : "#15135c", color: "#fff" }}>
              <span className={`font-playfair leading-none text-center ${i ? "text-[26px] sm:text-[34px]" : "text-[64px] sm:text-[92px]"}`}>{i ? "1 lakh" : "Rs 5 lakh"}</span>
            </div>
            <Name className="mt-4 !text-[18px]">{n}</Name><Small>{w}</Small>
          </div>
        ))}
      </div>
    </StoryPanel>
  );
}

/* World economies */
const GDP: [string, number][] = [["United States", 32.64], ["China", 21.55], ["Germany", 5.47], ["Japan", 4.34], ["United Kingdom", 4.27], ["India", 4.06], ["France", 3.55], ["Russia", 2.86], ["Italy", 2.7], ["Brazil", 2.65]];
const IMF = "IMF World Economic Outlook, October 2026, as reported by Admirals, Axi and Careerindia.";
export function EconomyBlocks() {
  const C: Record<string, string> = { "United States": "#8adcf0", China: "#ff5d73", India: "#ffb238" };
  const total = GDP.reduce((a, g) => a + g[1], 0);
  // Three bands of a treemap: the two giants, then two rows of four.
  const [a, b, ...rest] = GDP, r1 = rest.slice(0, 4), r3 = rest.slice(4);
  const s = (l: [string, number][]) => l.reduce((p, q) => p + q[1], 0);
  const Block = ([n, v]: [string, number], base: number) => (
    <div key={n} className="relative p-2 sm:p-4 min-w-0 overflow-hidden" style={{ flex: `${v} 1 0`, background: C[n] ?? "#5b6bd6", color: C[n] ? "#0b0d2e" : "#ffffff" }} data-tip={`$${fmt(v, 2)} trillion|${n}, 2026|${fmt((v / total) * 100, 1)}% of the top ten`}>
      <p className={`font-playfair leading-none ${base > 9 ? "text-[34px] sm:text-[64px]" : "text-[21px] sm:text-[36px]"}`}>{fmt(v, 2)}</p>
      <p className="font-plex text-[13px] sm:text-[15px] font-semibold leading-tight mt-1.5">{n}</p>
    </div>
  );
  return (
    <StoryPanel theme={T.space} title="India is the sixth largest economy in 2026" deck="The ten largest economies by GDP in current US dollars, in trillions. The area of each block follows the number." source={IMF} note="Projections for the calendar year 2026.">
      <div className="flex flex-col gap-1 h-[560px] sm:h-[600px]">
        <div className="flex gap-1" style={{ flex: `${s([a, b])} 1 0` }}>{[a, b].map((g) => Block(g, g[1]))}</div>
        <div className="flex gap-1" style={{ flex: `${s(r1)} 1 0` }}>{r1.map((g) => Block(g, g[1]))}</div>
        <div className="flex gap-1" style={{ flex: `${s(r3)} 1 0` }}>{r3.map((g) => Block(g, g[1]))}</div>
      </div>
    </StoryPanel>
  );
}
export function PppThree() {
  const P: [string, number, number, string][] = [["China", 44.55, 21.55, "#e8263c"], ["United States", 32.64, 32.64, "#1438c8"], ["India", 19.19, 4.06, "#0c3b2e"]];
  return (
    <StoryPanel theme={T.mint} title="Count what money buys and India is third" deck="Outer ring: GDP adjusted for local prices, in trillion international dollars. Solid centre: GDP at market exchange rates, in trillion US dollars." source={IMF} note="Areas follow the numbers. For the United States the two measures are the same by definition.">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 items-end">
        {P.map(([n, p, m, c]) => { const R = 100 * Math.sqrt(p / 44.55), r = 100 * Math.sqrt(m / 44.55); return (
          <div key={n} data-tip={`${n}|${fmt(p, 2)} trillion adjusted for prices|${fmt(m, 2)} trillion at market rates`}>
            <svg viewBox="0 0 204 204" className="w-full max-w-[300px] h-auto" aria-hidden><circle cx="102" cy={202 - R} r={r2(R)} fill={c} opacity=".28" /><circle cx="102" cy={202 - R} r={r2(r)} fill={c} /></svg>
            <Mid className="mt-3">{fmt(p, 2)}</Mid><Name>{n}</Name><Small>{fmt(m, 2)} at market rates</Small>
          </div>
        ); })}
      </div>
    </StoryPanel>
  );
}

/* Maps of India */
type S = (typeof states)[number];
const by = new Map(states.map((s) => [s.name, s]));
const TINY = new Set(["Lakshadweep", "Andaman and Nicobar Islands", "Puducherry", "Dadra and Nagar Haveli and Daman and Diu", "Chandigarh", "Delhi", "Goa", "Sikkim"]);
export function IndiaMap({ fill, tip, stroke, label, dot, text }: { fill: (s: S) => string; tip: (s: S) => string; stroke: string; label: string; dot?: string; text?: (s: S) => { t: string; c: string } | null }) {
  return (
    <svg viewBox={`-4 -4 ${shapes.width + 8} ${shapes.height + 8}`} className="w-full h-auto" role="img" aria-label={label}>
      {shapes.shapes.map((g) => { const s = by.get(g.name)!; return <path key={g.name} d={g.d} fill={fill(s)} stroke={stroke} strokeWidth={0.9} strokeLinejoin="round" data-tip={tip(s)} />; })}
      {shapes.shapes.filter((g) => TINY.has(g.name)).map((g) => { const s = by.get(g.name)!; return <circle key={g.name} cx={g.x} cy={g.y} r={5.5} fill={fill(s)} stroke={dot ?? stroke} strokeWidth={1.6} data-tip={tip(s)} />; })}
      {text && shapes.shapes.map((g) => { const t = text(by.get(g.name)!); return t && <text key={g.name} x={g.x} y={g.y + 4} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={t.c} stroke="#ffffff" strokeOpacity={0.85} strokeWidth={3} strokeLinejoin="round" paintOrder="stroke" pointerEvents="none" className="hidden sm:block">{t.t}</text>; })}
    </svg>
  );
}
const MAPNOTE = "Map merged from Census 2011 district boundaries by DataMeet (CC BY). Edges are simplified.";
const PASTEL = ["#ffd23f", "#ff8fa3", "#7fe0d3", "#8fb4ff", "#d3ee5e", "#ffb09c", "#cdb8ff"];
// Colours picked so that no two neighbours match.
const HUE: Record<string, number> = { "Jammu and Kashmir": 1, Ladakh: 0, "Himachal Pradesh": 2, Punjab: 3, Chandigarh: 0, Haryana: 0, Delhi: 1, Uttarakhand: 5, "Uttar Pradesh": 6, Rajasthan: 1, Gujarat: 4, "Madhya Pradesh": 2, Bihar: 0, Jharkhand: 4, "West Bengal": 1, Sikkim: 2, Assam: 3, "Arunachal Pradesh": 5, Nagaland: 0, Manipur: 1, Mizoram: 4, Tripura: 5, Meghalaya: 0, Chhattisgarh: 5, Odisha: 3, Maharashtra: 3, Telangana: 0, "Andhra Pradesh": 1, Karnataka: 6, Goa: 1, Kerala: 0, "Tamil Nadu": 4, Puducherry: 1, Lakshadweep: 0, "Andaman and Nicobar Islands": 1, "Dadra and Nagar Haveli and Daman and Diu": 1 };
const SHORT: Record<string, string> = { Rajasthan: "Jaipur", Gujarat: "Gandhinagar", "Madhya Pradesh": "Bhopal", Maharashtra: "Mumbai", Karnataka: "Bengaluru", "Uttar Pradesh": "Lucknow", Bihar: "Patna", Odisha: "Bhubaneswar", Telangana: "Hyderabad", "Andhra Pradesh": "Amaravati", "Tamil Nadu": "Chennai", Chhattisgarh: "Raipur", Jharkhand: "Ranchi", Ladakh: "Leh", "Arunachal Pradesh": "Itanagar", Punjab: "Chandigarh", Uttarakhand: "Dehradun" };
export function CapitalsMap() {
  return (
    <StoryPanel theme={T.ocean} title="28 states, 8 union territories" deck="Touch any state for its capital, area and population." source={`Capitals and areas from Wikipedia's list, which follows Census and state records. Population projections for 1 March 2026 from the Technical Group on Population Projections. ${MAPNOTE}`} note="City names are state capitals, placed in the middle of the state and not at the city itself. Small territories are marked with a circle. India's official boundary is shown.">
      <div className="max-w-[760px] mx-auto">
        <IndiaMap stroke="#063f55" label="Map of India's states and union territories with their capitals" fill={(s) => PASTEL[HUE[s.name]]} tip={(s) => `${s.name}|Capital: ${s.capital}${s.also ? ` (${s.also})` : ""}|${fmt(s.area)} sq km, ${s.pop >= 1e7 ? `${fmt(s.pop / 1e7, 1)} crore` : `${fmt(s.pop / 1e5, 1)} lakh`} people`} text={(s) => (SHORT[s.name] ? { t: SHORT[s.name], c: "#0d2f45" } : null)} />
      </div>
    </StoryPanel>
  );
}
const TOTAL = states.reduce((a, s) => a + s.area, 0);
export function AreaTiles() {
  const top = [...states].filter((s) => !s.ut).sort((a, b) => b.area - a.area);
  return (
    <StoryPanel theme={T.lime} title="Rajasthan is as big as 92 Goas" deck="Every state drawn as a square of its true area, largest first. Goa is the smallest." source="State areas in square kilometres, as listed by Wikipedia from Census and state records.">
      <div className="flex flex-wrap items-end gap-2 sm:gap-3">
        {top.map((s, i) => { const w = Math.sqrt(s.area / top[0].area) * 25; return (
          <div key={s.name} data-tip={`${fmt(s.area)} sq km|${s.name}|${fmt((s.area / TOTAL) * 100, 1)}% of the listed area`} className="relative" style={{ width: `${r2(w)}%` }}>
            <div className="aspect-square p-1 sm:p-2.5 overflow-hidden" style={{ background: s.name === "Goa" ? "#e8263c" : ["#0c3b2e", "#1438c8", "#15361d", "#2f6b2a"][i % 4], color: "#fff" }}>
              {w > 11 && <p className="font-plex text-[11px] sm:text-[15px] font-semibold leading-tight">{s.name}</p>}
              {w > 15 && <p className="hidden sm:block font-playfair text-[24px] leading-none mt-1">{fmt(s.area)}</p>}
            </div>
          </div>
        ); })}
      </div>
      <Small className="mt-5">The small red square is Goa, {fmt(by.get("Goa")!.area)} sq km. Touch any square for its name and size.</Small>
    </StoryPanel>
  );
}
const cap = (s: S) => `${s.capital}${s.also ? ` (${s.also})` : ""}`;
export const StatesTable = () => <OpenTable caption="States of India with capital, area and population" columns={["State", "Capital", "Area, sq km", "Population 2026, projected"]} rows={states.filter((s) => !s.ut).sort((a, b) => a.name.localeCompare(b.name)).map((s) => [s.name, cap(s), s.area, s.pop])} />;
export const UTTable = () => <OpenTable caption="Union territories of India with capital, area and population" columns={["Union territory", "Capital", "Area, sq km", "Population 2026, projected"]} rows={states.filter((s) => s.ut).sort((a, b) => a.name.localeCompare(b.name)).map((s) => [s.name, cap(s), s.area, s.pop])} />;

/* Population */
const TG = "Technical Group on Population Projections, Government of India (July 2020), figures for 1 March 2026.";
export function PeopleCrowd() {
  const s = [...states].sort((a, b) => b.pop - a.pop), top = s.slice(0, 8), rest = s.slice(8).reduce((a, b) => a + b.pop, 0);
  const g = [...top.map((x) => ({ n: x.name, p: x.pop })), { n: "The other 28", p: rest }];
  const C = ["#e8263c", "#ffb238", "#1438c8", "#ff8fc0", "#0c3b2e", "#ff7a2f", "#6a2be0", "#7fa9ff", "#ffffff"];
  const units = g.map((x) => Math.round(x.p / 5e6)); const who: number[] = []; units.forEach((u, i) => { for (let k = 0; k < u; k++) who.push(i); });
  return (
    <StoryPanel theme={T.coral} title="Every sixth Indian lives in Uttar Pradesh" deck="India's 142.3 crore people in 2026. Each figure is 50 lakh people." source={TG}>
      <Keys className="mb-6" items={g.map((x, i) => ({ c: C[i], t: `${x.n}, ${fmt(x.p / 1e7, 1)} cr` }))} />
      <div className="hidden sm:block"><Field n={who.length} cols={32} d={PERSON} gw={20} gh={34} pad={1.2} label="People by state" fill={(i) => C[who[i]]} tip={(i) => `${fmt(g[who[i]].p / 1e7, 2)} crore|${g[who[i]].n}`} /></div>
      <div className="sm:hidden"><Field n={who.length} cols={19} d={PERSON} gw={20} gh={34} pad={1.2} label="People by state" fill={(i) => C[who[i]]} tip={(i) => `${fmt(g[who[i]].p / 1e7, 2)} crore|${g[who[i]].n}`} /></div>
    </StoryPanel>
  );
}
export function DensityMap() {
  const D = (s: S) => s.pop / s.area, st = [100, 250, 500, 1000], C = ["#4b3a86", "#7d4fd0", "#ff5d73", "#ffb238", "#fff0b0"];
  const c = (v: number) => C[st.filter((t) => v >= t).length];
  return (
    <StoryPanel theme={T.storm} title="Bihar packs 1,405 people into each square kilometre" deck="People per square kilometre in 2026. Arunachal Pradesh has 19." source={`${TG} ${MAPNOTE}`} note="Density is worked out by SankhyaIQ from projected population and state area.">
      <Keys className="mb-6" items={["Under 100", "100 to 250", "250 to 500", "500 to 1,000", "Over 1,000"].map((t, i) => ({ c: C[i], t }))} />
      <div className="max-w-[700px] mx-auto"><IndiaMap stroke="#15135c" dot="#ffffff" label="Population density by state" fill={(s) => c(D(s))} tip={(s) => `${fmt(D(s))} people per sq km|${s.name}`} /></div>
    </StoryPanel>
  );
}
export const PopulationTable = () => <OpenTable caption="Population of Indian states and union territories, 2011 and 2026" columns={["State or territory", "2011 census", "2026, projected", "Growth", "Share of India"]} rows={[...states].sort((a, b) => b.pop - a.pop).map((s) => [s.name, s.pop11, s.pop, `${signed((s.pop / s.pop11 - 1) * 100, 1)}%`, `${fmt((s.pop / states.reduce((a, x) => a + x.pop, 0)) * 100, 1)}%`])} />;

/* Income by state */
const NSDP = "Reserve Bank of India and National Statistics Office, per capita net state domestic product at current prices, 2024-25, as compiled by FindEasy.";
export function IncomeMap() {
  const st = [120000, 180000, 260000, 340000], C = ["#ffe39a", "#ffb238", "#ff5d73", "#b3127a", "#2a0f6e"];
  const c = (s: S) => (s.income ? C[st.filter((t) => s.income! >= t).length] : "#ffffff");
  return (
    <StoryPanel theme={T.sky} title="The south and west earn more. The Gangetic plain earns less" deck="Income per person in 2024-25, in rupees a year at current prices." source={`${NSDP} ${MAPNOTE}`} note="White means no figure in the source.">
      <Keys className="mb-6" items={["Under 1.2 lakh", "1.2 to 1.8 lakh", "1.8 to 2.6 lakh", "2.6 to 3.4 lakh", "Over 3.4 lakh"].map((t, i) => ({ c: C[i], t }))} />
      <div className="max-w-[700px] mx-auto"><IndiaMap stroke="#aeddff" dot="#0b2350" label="Per capita income by state" fill={c} tip={(s) => (s.income ? `Rs ${fmt(s.income)}|${s.name}, 2024-25` : `No figure|${s.name}`)} /></div>
    </StoryPanel>
  );
}
export function IncomeLadder() {
  const s = states.filter((x) => x.income && !x.ut).sort((a, b) => b.income! - a.income!);
  return (
    <StoryPanel theme={T.forest} title="One person's income in Sikkim equals nine in Bihar" deck="Income per person in each state in 2024-25, in rupees a year. Union territories are in the table below." source={NSDP}>
      <ul className="space-y-1">
        {s.map((x, i) => (
          <li key={x.name} className="grid grid-cols-[116px_minmax(0,1fr)] sm:grid-cols-[170px_minmax(0,1fr)] gap-3 items-center" data-tip={`Rs ${fmt(x.income!)}|${x.name}|${fmt(x.income! / s[s.length - 1].income!, 1)} times Bihar`}>
            <span className="font-plex text-[13px] sm:text-[15px] leading-tight text-right">{x.name}</span>
            <span className="flex items-center gap-2"><span className="h-5 sm:h-6 rounded-r-full" style={{ width: `${(x.income! / s[0].income!) * 72}%`, background: x.name === "Bihar" ? "#ff7a5c" : i < 5 ? "#ffb238" : "#5ee0a0" }} /><span className="font-playfair text-[17px] sm:text-[20px] leading-none">{fmt(x.income!)}</span></span>
          </li>
        ))}
      </ul>
    </StoryPanel>
  );
}
export const IncomeTable = () => <OpenTable caption="Per capita income by state and union territory, 2024-25" columns={["Rank and name", "Rs a year", "Rs a month"]} rows={states.filter((s) => s.income).sort((a, b) => b.income! - a.income!).map((s, i) => [`${i + 1}. ${s.name}`, s.income!, Math.round(s.income! / 12)])} />;

/* Rivers */
const RIVERS: [string, number, number | null, string][] = [["Ganga", 2525, null, "Uttarakhand to the Bay of Bengal"], ["Godavari", 1465, null, "Maharashtra to the Bay of Bengal"], ["Krishna", 1400, null, "Maharashtra to the Bay of Bengal"], ["Yamuna", 1376, null, "Uttarakhand to the Ganga at Prayagraj"], ["Narmada", 1312, null, "Madhya Pradesh to the Arabian Sea"], ["Indus", 1114, 3180, "Tibet to the Arabian Sea"], ["Brahmaputra", 916, 2900, "Tibet to the Bay of Bengal"], ["Mahanadi", 851, null, "Chhattisgarh to the Bay of Bengal"], ["Kaveri", 800, null, "Karnataka to the Bay of Bengal"], ["Tapi", 724, null, "Madhya Pradesh to the Arabian Sea"]];
export function RiverLines() {
  const k = 860 / 3180, C = ["#8adcf0", "#5ee0a0", "#ffb238", "#8adcf0", "#ff5d73", "#5ee0a0", "#ffb238", "#8adcf0", "#ff5d73", "#5ee0a0"];
  const wave = (a: number, b: number, y: number) => { let d = `M${r2(a)} ${r2(y + Math.sin(a / 26) * 6)}`; for (let x = a + 6; x < b; x += 6) d += `L${r2(x)} ${r2(y + Math.sin(x / 26) * 6)}`; return `${d}L${r2(b)} ${r2(y + Math.sin(b / 26) * 6)}`; };
  return (
    <StoryPanel theme={T.ocean} title="The Ganga is the longest river in India at 2,525 km" deck="Ten long rivers drawn to one scale. The bright part flows in India. The faint part flows outside it." source="Central Water Commission lengths, as listed by Vajiram and Ravi and SSC Adda.">
      <svg viewBox="0 0 880 780" className="hidden sm:block w-full h-auto" role="img" aria-label={RIVERS.map((r) => `${r[0]} ${r[1]} km`).join(", ")}>
        {RIVERS.map(([n, l, t, w], i) => { const y = 52 + i * 76; return (
          <g key={n} data-tip={`${fmt(l)} km in India|${n}${t ? `|${fmt(t)} km in all` : ""}|${w}`}>
            {t && <path d={wave(l * k, t * k, y)} fill="none" stroke="#ffffff" strokeOpacity=".25" strokeWidth="11" />}
            <path d={wave(4, l * k, y)} fill="none" stroke={C[i]} strokeWidth="13" strokeLinecap="round" />
            <text x="0" y={y - 18} fontSize="19" fontWeight="600" fill="#fff">{n}</text><text x={r2(l * k + 12)} y={y - 16} fontSize="26" fill="#fff" style={serif}>{fmt(l)} km{t ? ` in India, ${fmt(t)} km in all` : ""}</text>
          </g>
        ); })}
      </svg>
      <ul className="sm:hidden space-y-4">{RIVERS.map(([n, l, t], i) => <li key={n}><div className="flex justify-between items-baseline gap-2"><Name>{n}</Name><span className="font-playfair text-[22px] leading-none">{fmt(l)} km</span></div><svg viewBox="0 0 880 34" className="w-full h-auto mt-1" aria-hidden>{t && <path d={wave(l * k, t * k, 17)} fill="none" stroke="#fff" strokeOpacity=".28" strokeWidth="16" />}<path d={wave(8, l * k, 17)} fill="none" stroke={C[i]} strokeWidth="18" strokeLinecap="round" /></svg>{t && <Small>{fmt(t)} km in all</Small>}</li>)}</ul>
    </StoryPanel>
  );
}

/* Peaks */
const PEAKS: [string, number, string][] = [["Kanchenjunga", 8586, "Sikkim"], ["Nanda Devi", 7816, "Uttarakhand"], ["Kamet", 7756, "Uttarakhand"], ["Saltoro Kangri", 7742, "Ladakh"], ["Saser Kangri I", 7672, "Ladakh"], ["Saser Kangri II", 7518, "Ladakh"], ["Mamostong Kangri", 7516, "Ladakh"], ["Saser Kangri III", 7495, "Ladakh"], ["Teram Kangri I", 7462, "Ladakh"], ["Jongsong Peak", 7462, "Sikkim"]];
export function PeakRange() {
  const H = 430, k = H / 8586;
  const Peak = (x: number, w: number, h: number, c: string, i: number) => { const top = 470 - h * k, j = (t: number, s: number) => (rnd(i * 9 + s) - 0.5) * 12 * t; const L = [0.25, 0.5, 0.75].map((t) => [x - (w / 2) * t + j(t, t * 4), top + (470 - top) * t]), R = [0.75, 0.5, 0.25].map((t) => [x + (w / 2) * t + j(t, t * 7), top + (470 - top) * t]); return <><path d={`M${x} ${r2(top)}L${L.map((p) => p.map(r2).join(" ")).join("L")}L${x - w / 2} 470H${x + w / 2}L${R.map((p) => p.map(r2).join(" ")).join("L")}Z`} fill={c} /><path d={`M${x} ${r2(top)}L${r2(L[0][0])} ${r2(L[0][1])}L${x - 8} ${r2(L[0][1] - 16)}L${x + 2} ${r2(L[0][1] + 8)}L${x + 11} ${r2(L[0][1] - 14)}L${r2(R[2][0])} ${r2(R[2][1])}Z`} fill="#ffffff" /></>; };
  return (
    <StoryPanel theme={T.petal} title="Kanchenjunga stands 770 metres above Nanda Devi, the next on the list" deck="Ten of India's highest mountains, with heights above sea level drawn to scale from zero." source="WorldAtlas, Wikipedia and Vajiram and Ravi." note="Mountain widths are drawn for looks. Only the heights carry data. Other summits of the same massif, such as the lesser peaks of Kanchenjunga, are left out.">
      <svg viewBox="0 0 1000 560" className="hidden sm:block w-full h-auto" role="img" aria-label={PEAKS.map((p) => `${p[0]} ${p[1]} metres`).join(", ")}>
        <path d={`M0 ${r2(470 - 8000 * k)}H1000`} stroke="#3a0f3f" strokeDasharray="3 6" /><text x="1000" y={r2(470 - 8000 * k - 7)} textAnchor="end" fontSize="13" fill="#3a0f3f">8,000 m</text>
        {PEAKS.map(([n, h, s], i) => <g key={n} data-tip={`${fmt(h)} m|${n}|${s}`}>{Peak(50 + i * 100, 128, h, i ? ["#1438c8", "#6a2be0", "#15135c"][i % 3] : "#e8263c", i)}</g>)}
        {PEAKS.map(([n, h, s], i) => { const [a, ...b] = n.split(" "); return <g key={n} textAnchor="middle" fill="#3a0f3f"><text x={50 + i * 100} y={r2(470 - h * k - 10)} fontSize="24" style={serif}>{fmt(h)}</text><text x={50 + i * 100} y="492" fontSize="14" fontWeight="600">{a}</text><text x={50 + i * 100} y="509" fontSize="14" fontWeight="600">{b.join(" ")}</text><text x={50 + i * 100} y="530" fontSize="13">{s}</text></g>; })}
      </svg>
      <div className="sm:hidden">
        <svg viewBox="0 0 1000 470" className="w-full h-[210px]" preserveAspectRatio="none" aria-hidden>{PEAKS.map(([n, h], i) => <g key={n}>{Peak(50 + i * 100, 128, h, i ? ["#1438c8", "#6a2be0", "#15135c"][i % 3] : "#e8263c", i)}</g>)}</svg>
        <ol className="mt-4">{PEAKS.map(([n, h, w]) => <li key={n} className="flex justify-between items-baseline gap-3 py-1.5 border-t border-[#3a0f3f33]"><span><Name>{n}</Name><Small>{w}</Small></span><span className="font-playfair text-[28px] leading-none whitespace-nowrap">{fmt(h)} m</span></li>)}</ol>
      </div>
    </StoryPanel>
  );
}

/* Air */
export function DustJars() {
  const J: [string, number, string][] = [["Byrnihat", 100, "Assam and Meghalaya border"], ["Delhi", 96, "Capital"], ["Ghaziabad", 93, "Uttar Pradesh"], ["India's yearly limit", 40, "National standard"], ["WHO guideline", 5, "Advised yearly level"]];
  return (
    <StoryPanel theme={T.sand} title="India's three most polluted cities breathe more than twice the legal limit" deck="Fine dust (PM2.5) in the air, averaged over 2025. Each dot is one microgram in a cubic metre of air." source="Centre for Research on Energy and Clean Air, Tracing the Hazy Air 2026. WHO air quality guidelines 2021.">
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-5">
        {J.map(([n, v, w], j) => (
          <div key={n} data-tip={`${v} micrograms per cubic metre|${n}`}>
            <svg viewBox="0 0 160 240" className="w-full h-auto" aria-hidden><rect x="6" y="22" width="148" height="212" rx="26" fill="#fff" opacity=".6" /><rect x="26" y="4" width="108" height="22" rx="6" fill={j > 2 ? "#0c3b2e" : "#a51c30"} />{Array.from({ length: 108 }, (_, i) => i).sort((a, b) => rnd(a + j * 311) - rnd(b + j * 311)).slice(0, v).map((i) => { const c = i % 9, r = Math.floor(i / 9); return <circle key={i} cx={r2(24 + c * 14 + (rnd(i + j * 200) - 0.5) * 8)} cy={r2(42 + r * 16 + (rnd(i * 3 + j * 77) - 0.5) * 8)} r="4.6" fill={j > 2 ? "#0c3b2e" : "#a51c30"} />; })}</svg>
            <Mid className="mt-2">{v}</Mid><Name>{n}</Name><Small>{w}</Small>
          </div>
        ))}
      </div>
    </StoryPanel>
  );
}

/* AI assistants */
export function AiUsers() {
  const A: [string, number, number | null, string, string][] = [["ChatGPT", 330, 297, "OpenAI", "#5ee0a0"], ["Gemini", 229, null, "Google", "#8adcf0"], ["Claude", 72.3, 13.3, "Anthropic", "#ffb238"]];
  return (
    <StoryPanel theme={T.space} title="A third of a billion people in India used ChatGPT in May 2026" deck="Monthly users in India, in millions. Solid discs show May 2026. Dashed rings show December 2025 where a figure was reported." source="Sensor Tower, State of AI 2026, as reported by Business Standard and Digit." note="Estimates by a private research firm that count apps and the web. The area of each disc follows the number.">
      <div className="grid sm:grid-cols-3 gap-8 items-end">
        {A.map(([n, v, o, m, c]) => { const r = 118 * Math.sqrt(v / 330), q = o ? 118 * Math.sqrt(o / 330) : 0; return (
          <div key={n} data-tip={`${fmt(v, v % 1 ? 1 : 0)} million|${n}, May 2026${o ? `|${fmt(o, o % 1 ? 1 : 0)} million in December 2025` : ""}`}>
            <svg viewBox="0 0 240 240" className="w-full max-w-[300px] h-auto" aria-hidden><circle cx="120" cy={238 - r} r={r2(r)} fill={c} />{o && <circle cx="120" cy={238 - r} r={r2(q)} fill="none" stroke="#0b0d2e" strokeWidth="2.5" strokeDasharray="5 5" />}</svg>
            <Mid className="mt-3">{fmt(v, v % 1 ? 1 : 0)} million</Mid><Name>{n}</Name><Small>{m}{o ? `. Was ${fmt(o, o % 1 ? 1 : 0)} million in December` : ""}</Small>
          </div>
        ); })}
      </div>
    </StoryPanel>
  );
}

/* Petrol */
const FUEL: [string, number, number][] = [["Hyderabad", 116.15, 104.23], ["Kolkata", 113.51, 99.82], ["Jaipur", 113.19, 98.25], ["Bengaluru", 111.68, 99.56], ["Mumbai", 111.21, 97.83], ["Chennai", 107.76, 99.55], ["Delhi", 102.12, 95.2]];
export function FuelDrops() {
  return (
    <StoryPanel theme={T.brick} title="The same litre costs Rs 14 more in Hyderabad than in Delhi" deck="Petrol and diesel prices on 24 December 2026, in rupees a litre. Each drop is filled to the price, with the top of the drop at Rs 120." source="Newstrack city list for 24 December 2026, matched with HDFC Sky." note="Prices at Indian Oil, Bharat Petroleum and Hindustan Petroleum pumps. State taxes explain most of the gap between cities.">
      <Keys className="mb-6" items={[{ c: "#ffd23f", t: "Petrol" }, { c: "#8adcf0", t: "Diesel" }]} />
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-x-5 gap-y-8">
        {FUEL.map(([n, p, d], i) => (
          <div key={n} data-tip={`${n}|Petrol Rs ${fmt(p, 2)}|Diesel Rs ${fmt(d, 2)}`}>
            <div className="flex items-end gap-1">{([[p, "#ffd23f"], [d, "#8adcf0"]] as [number, string][]).map(([v, c], k) => <svg key={k} viewBox="0 0 20 24" className="w-1/2 h-auto" aria-hidden><clipPath id={`f${i}${k}`}><rect x="0" y={r2(23 - (v / 120) * 23)} width="20" height="24" /></clipPath><path d={DROP} fill="#ffffff" opacity=".22" /><path d={DROP} fill={c} clipPath={`url(#f${i}${k})`} /></svg>)}</div>
            <p className="font-playfair text-[30px] leading-none mt-3">{fmt(p, 2)}</p><Small>Diesel {fmt(d, 2)}</Small><Name className="mt-1">{n}</Name>
          </div>
        ))}
      </div>
    </StoryPanel>
  );
}

/* Eclipse */
const EC = eclipse as { city: string; start: string; max: string; end: string; obsc: number; mag: number }[];
const pm = (t: string) => { const [h, m] = t.split(":").map(Number); return `${h > 12 ? h - 12 : h}:${String(m).padStart(2, "0")} pm`; };
export function EclipseSuns() {
  const pick = ["Thiruvananthapuram", "Bengaluru", "Chennai", "Mumbai", "Hyderabad", "Ahmedabad", "Nagpur", "Jaipur", "Delhi", "Kolkata"].map((c) => EC.find((e) => e.city === c)!);
  return (
    <StoryPanel theme={T.storm} title="How much of the Sun your city loses on 2 August 2027" deck="Each Sun shows the largest bite the Moon takes, with the time it happens. The south sees far more than the north." source="Calculated by SankhyaIQ with the PyEphem astronomy library. Times agree with Hontara and Aryabhat within a minute or two." note="The size of the bite is to scale. Its angle in the sky will differ from the drawing. Never look at the Sun without certified eclipse glasses.">
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-x-6 gap-y-8">
        {pick.map((e) => { const R = 60, r = 62, sep = R + r - e.mag * 2 * R, a = Math.PI * 0.78; return (
          <div key={e.city} data-tip={`${fmt(e.obsc)}% covered|${e.city}|${pm(e.start)} to ${pm(e.end)}`}>
            <svg viewBox="-72 -72 144 144" className="w-full h-auto" aria-hidden><circle r="68" fill="#ffb238" opacity=".22" /><clipPath id={`e${e.city}`}><circle r={R} /></clipPath><circle r={R} fill="#ffd23f" /><circle cx={r2(Math.cos(a) * sep)} cy={r2(Math.sin(a) * sep)} r={r} fill="#15135c" clipPath={`url(#e${e.city})`} /></svg>
            <p className="font-playfair text-[36px] leading-none mt-2">{fmt(e.obsc)}%</p><Name>{e.city}</Name><Small>Peak at {pm(e.max)}</Small>
          </div>
        ); })}
      </div>
    </StoryPanel>
  );
}
export const EclipseTable = () => <OpenTable caption="Solar eclipse of 2 August 2027, times in Indian Standard Time" columns={["City", "Starts", "Peak", "Ends", "Sun covered"]} rows={EC.map((e) => [e.city, pm(e.start), pm(e.max), pm(e.end), e.obsc < 1 ? "Under 1%" : `${Math.round(e.obsc)}%`])} />;
