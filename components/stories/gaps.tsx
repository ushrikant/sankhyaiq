import power from "@/data/power-bills.json";
import { T } from "@/components/stage/themes";
import { Field, Keys, Mid, Name, PERSON, Small, fmt, r2 } from "@/components/stage/kit";
import { FILERS, PAY, POINTS } from "@/lib/pay";
import { IndiaMap, OpenTable } from "./searched";
import StoryPanel from "./StoryPanel";

// Graphics for questions that few sites answer well, added 24 December 2026.
const PLFS = "Periodic Labour Force Survey 2025, MoSPI, computed from unit records by the India Labour Observatory.";
const B300 = power.b300 as Record<string, number>;

/* Salary rank */
export function HundredSalaries() {
  const G: [number, string, string][] = [[10, "Under Rs 7,000", "#12263f"], [15, "Rs 7,000 to 10,000", "#4c5a6e"], [25, "Rs 10,000 to 15,000", "#2360d8"], [25, "Rs 15,000 to 25,800", "#0b8f63"], [15, "Rs 25,800 to 48,000", "#ea580c"], [10, "Rs 48,000 and above", "#f8b48a"]];
  const who = G.flatMap(([n], i) => Array.from({ length: n }, () => i));
  const f = (cols: number) => <Field n={100} cols={cols} d={PERSON} gw={20} gh={34} pad={1.25} label={G.map((g) => `${g[0]} in 100 earn ${g[1]}`).join(", ")} fill={(i) => G[who[i]][2]} tip={(i) => `${G[who[i]][0]} in 100|Earn ${G[who[i]][1].toLowerCase().replace("rs", "Rs")} a month`} />;
  return (
    <StoryPanel theme={T.storm} title="Line up 100 salaried Indians by pay. The middle one earns Rs 15,000 a month" deck="Each figure is one in every hundred people with a regular wage or salary. Lowest paid first." source={PLFS} note="Counts regular wage and salaried workers only. They are 23.6% of India's workers.">
      <Keys className="mb-6" items={G.map(([n, t, c]) => ({ c, t: `${t}, ${n}` }))} />
      <div className="hidden sm:block">{f(25)}</div><div className="sm:hidden">{f(12)}</div>
    </StoryPanel>
  );
}
export function PayGap() {
  const m = PAY.all.men, w = PAY.all.women, max = 50000;
  const L = ["Lowest tenth", "Lowest quarter", "Middle", "Top quarter", "Top tenth"], S = ["earns less than", "earns less than", "earner gets", "starts at", "starts at"];
  return (
    <StoryPanel theme={T.coral} title="At the middle, a salaried woman earns Rs 10,000. A man earns Rs 16,500" deck="Monthly pay at five points of the scale. The gap narrows as pay rises." source={PLFS}>
      <Keys className="mb-6" items={[{ c: "#2360d8", t: "Men" }, { c: "#ffffff", t: "Women" }]} />
      <ul className="space-y-6">
        {POINTS.map((p, i) => (
          <li key={p} data-tip={`${L[i]}|Men Rs ${fmt(m[i])}|Women Rs ${fmt(w[i])}|Women get ${fmt((w[i] / m[i]) * 100)}% of men's pay`}>
            <Name>{L[i]} <span className="font-normal">{S[i]}</span></Name>
            {[[m[i], "#2360d8", "#12263f"], [w[i], "#ffffff", "#12263f"]].map(([v, c, t]) => <div key={c as string} className="flex items-center gap-3 mt-1.5"><span className="h-7 sm:h-9 rounded-r-full" style={{ width: `${r2(((v as number) / max) * 72)}%`, background: c as string }} /><span className="font-playfair text-[22px] sm:text-[28px] leading-none" style={{ color: t as string }}>{fmt(v as number)}</span></div>)}
          </li>
        ))}
      </ul>
    </StoryPanel>
  );
}
export function FilerBlocks() {
  const C = ["#ea580c", "#f8b48a", "#a63c05", "#2360d8"];
  return (
    <StoryPanel theme={T.mint} title="Eight in ten people who file tax returns report under Rs 10 lakh a year" deck="Individual income tax returns filed in 2025-26, by yearly income. The width of each block is its share." source="Income Tax e-Filing Portal, as compiled by ITR Stats. 8.22 crore individual returns.">
      <div className="flex h-[150px] sm:h-[200px] gap-1">{FILERS.map((f, i) => <div key={f.label} className="flex items-end p-2 sm:p-4 overflow-hidden" style={{ flex: `${f.share} 1 0`, background: C[i], color: i > 1 ? "#ffffff" : "#12263f" }} data-tip={`${fmt(f.share, 1)}%|${f.label}`}>{f.share > 10 && <span className="font-playfair text-[28px] sm:text-[52px] leading-none">{fmt(f.share, 1)}%</span>}</div>)}</div>
      <Keys className="mt-5" items={FILERS.map((f, i) => ({ c: C[i], t: `${f.label}, ${fmt(f.share, 1)}%` }))} />
    </StoryPanel>
  );
}
export const PayTable = () => <OpenTable caption="Monthly pay of regular wage and salaried workers, 2025, in rupees" columns={["Group", "Lowest tenth, below", "Lowest quarter, below", "Middle", "Top quarter, from", "Top tenth, from"]} rows={([["Everyone", PAY.all.all], ["Men", PAY.all.men], ["Women", PAY.all.women], ["Towns and cities", PAY.urban.all], ["Villages", PAY.rural.all], ["Men, towns and cities", PAY.urban.men], ["Women, towns and cities", PAY.urban.women], ["Men, villages", PAY.rural.men], ["Women, villages", PAY.rural.women]] as [string, number[]][]).map(([n, q]) => [n, ...q])} />;

/* Electricity */
const CEA = "Central Electricity Authority, average rates of electricity supply as on 31 March 2026, compiled by WealthMetric.";
const MAPS = "Map merged from Census 2011 district boundaries by DataMeet (CC BY). Edges are simplified.";
export function PowerMap() {
  const st = [1300, 1700, 2100, 2500], C = ["#f8b48a", "#ea580c", "#a63c05", "#2360d8", "#9dbbf2"];
  return (
    <StoryPanel theme={T.lagoon} title="The same 300 units cost Rs 1,169 in Delhi and Rs 3,839 in Maharashtra" deck="Monthly bill for a home that uses 300 units, before any subsidy." source={`${CEA} ${MAPS}`} note="Includes the fixed charge and electricity duty. Leaves out subsidies, free units and fuel surcharges. Urban rates where a state has separate ones. Maharashtra means the state company, outside Mumbai.">
      <Keys className="mb-6" items={["Under Rs 1,300", "Rs 1,300 to 1,700", "Rs 1,700 to 2,100", "Rs 2,100 to 2,500", "Over Rs 2,500"].map((t, i) => ({ c: C[i], t }))} />
      <div className="max-w-[700px] mx-auto"><IndiaMap stroke="#12263f" label="Electricity bill for 300 units by state" fill={(s) => C[st.filter((t) => B300[s.name] >= t).length]} tip={(s) => `Rs ${fmt(B300[s.name])}|${s.name}, 300 units|Rs ${fmt(B300[s.name] / 300, 2)} a unit`} /></div>
    </StoryPanel>
  );
}
// One bulb per state. The glow grows with the bill.
export function BulbRow() {
  const pick = ["Goa", "Delhi", "Gujarat", "Tamil Nadu", "Uttar Pradesh", "Karnataka", "Kerala", "West Bengal", "Bihar", "Maharashtra"], max = B300.Maharashtra;
  return (
    <StoryPanel theme={T.space} title="A bigger bulb means a bigger bill" deck="Monthly bill for 300 units in ten states, before subsidy. The area of each bulb follows the bill." source={CEA}>
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-x-4 gap-y-8">
        {pick.map((s) => { const k = 1.1 * Math.sqrt(B300[s] / max); return (
          <div key={s} data-tip={`Rs ${fmt(B300[s])}|${s}|Rs ${fmt(B300[s] / 300, 2)} a unit`}>
            <svg viewBox="0 0 160 185" className="w-full max-w-[190px] h-auto" aria-hidden><g transform={`translate(${r2(6 - 21 * k)} ${r2(182 - 169 * k)}) scale(${r2(k)})`}><circle cx="80" cy="82" r="59" fill="#ea580c" opacity=".45" /><path d="M80 42a40 40 0 0 0-24 72c6 5 9 11 9 19h30c0-8 3-14 9-19a40 40 0 0 0-24-72Z" fill="#f8b48a" /><path d="M66 92l8-12 6 12 6-12 8 12M74 92v40M86 92v40" fill="none" stroke="#a63c05" strokeWidth="3" /><rect x="64" y="136" width="32" height="9" rx="3" fill="#4c5a6e" /><rect x="64" y="148" width="32" height="9" rx="3" fill="#4c5a6e" /><path d="M70 160h20l-5 9H75Z" fill="#4c5a6e" /></g></svg>
            <Mid className="!text-[30px] sm:!text-[36px]">Rs {fmt(B300[s])}</Mid><Name>{s}</Name>
          </div>
        ); })}
      </div>
    </StoryPanel>
  );
}
export const PowerTable = () => <OpenTable caption="Electricity bill for 300 units a month, cheapest first, before subsidy" columns={["State or territory", "Monthly bill, Rs", "Rs a unit"]} rows={Object.entries(B300).sort((a, b) => a[1] - b[1]).map(([s, v], i) => [`${i + 1}. ${s}`, v, fmt(v / 300, 2)])} />;

/* Census */
export function CensusSteps() {
  const Y: [number, number][] = [[1951, 36.1], [1961, 43.9], [1971, 54.8], [1981, 68.3], [1991, 84.6], [2001, 102.9], [2011, 121.1]];
  const x = (y: number) => 40 + ((y - 1951) / 76) * 820, R = (p: number) => 55 * Math.sqrt(p / 142.3);
  return (
    <StoryPanel theme={T.marigold} title="India has gone 16 years without a count. The gap was always ten" deck="People counted at each census since independence, in crore." source="Census of India, 1951 to 2011. Technical Group on Population Projections for 2026." note="The figure marked with a question mark is the government's projection for 2026. It is not a count.">
      <svg viewBox="0 60 920 200" className="hidden sm:block w-full h-auto" role="img" aria-label={Y.map(([y, p]) => `${y}: ${p} crore`).join(", ")}>
        <path d={`M${x(1951)} 190H${x(2011)}`} stroke="#12263f" strokeWidth="3" /><path d={`M${x(2011)} 190H${x(2027)}`} stroke="#ea580c" strokeWidth="3" strokeDasharray="4 8" />
        {Y.map(([y, p], i) => <g key={y} data-tip={`${fmt(p, 1)} crore|Census ${y}`}><circle cx={x(y)} cy={190 - R(p)} r={r2(R(p))} fill={["#2360d8", "#12263f"][i % 2]} /><text x={x(y)} y={190 - R(p) + 7} textAnchor="middle" fontSize="21" fill="#ffffff" style={{ fontFamily: "var(--font-playfair)" }}>{fmt(p, 1)}</text><text x={x(y)} y="218" textAnchor="middle" fontSize="16" fontWeight="600" fill="#12263f">{y}</text></g>)}
        <g data-tip="142.3 crore|Projection for 2026"><circle cx={x(2027)} cy={135} r="54" fill="#ffffff" fillOpacity=".5" stroke="#ea580c" strokeWidth="3" strokeDasharray="7 7" /><text x={x(2027)} y={143} textAnchor="middle" fontSize="24" fill="#f8b48a" style={{ fontFamily: "var(--font-playfair)" }}>142.3?</text><text x={x(2027)} y="218" textAnchor="middle" fontSize="16" fontWeight="600" fill="#f8b48a">2027</text></g>
        <text x={(x(2011) + x(2027)) / 2} y="248" textAnchor="middle" fontSize="16" fill="#f8b48a" fontWeight="600">16 years</text>
      </svg>
      <ul className="sm:hidden space-y-2">{[...Y, [2027, 142.3] as [number, number]].map(([y, p]) => <li key={y} className="grid grid-cols-[46px_1fr] items-center gap-3"><Name>{y}</Name><span className="flex items-center gap-2"><span className="h-7 rounded-r-full" style={{ width: `${(p / 142.3) * 66}%`, background: y === 2027 ? "#ea580c" : "#2360d8" }} /><span className="font-playfair text-[22px] leading-none">{fmt(p, 1)}{y === 2027 ? "?" : ""}</span></span></li>)}</ul>
    </StoryPanel>
  );
}
export function ThenNow() {
  const D: [string, number, number, string, string][] = [["Electricity at home", 67.2, 98.3, "Main source of lighting", "NFHS 2023-24"], ["Gas or other clean cooking fuel", 28.5, 71.6, "LPG or piped gas", "NFHS 2023-24"], ["Internet at home", 3.1, 86.3, "Computer with internet", "Any device, NSS survey 2025"]];
  return (
    <StoryPanel theme={T.forest} title="The last census saw an India where 3 homes in 100 had internet" deck="Share of homes with each thing. The left house is the 2011 census. The right house is the latest national survey." source="Census of India 2011. National Family Health Survey 2023-24. Comprehensive Modular Survey on Telecom 2025, MoSPI." note="The surveys word some questions differently from the census, so read each pair as a direction and not an exact change.">
      <div className="grid sm:grid-cols-3 gap-x-12 gap-y-9">
        {D.map(([n, a, b, wa, wb], i) => (
          <div key={n}><Name className="!text-[18px] mb-3">{n}</Name>
            <div className="grid grid-cols-2 gap-4">{([[a, "2011", wa, "#4c5a6e"], [b, "Now", wb, "#ea580c"]] as [number, string, string, string][]).map(([v, y, w, c], k) => <div key={y} data-tip={`${fmt(v, 1)}%|${n}, ${y}|${w}`}><svg viewBox="0 0 100 92" className="w-full h-auto" aria-hidden><clipPath id={`h${i}${k}`}><rect x="0" y={r2(90 - v * 0.88)} width="100" height="92" /></clipPath><path d="M50 2 96 40H86V90H14V40H4Z" fill="#12263f" opacity=".16" /><path d="M50 2 96 40H86V90H14V40H4Z" fill={c} clipPath={`url(#h${i}${k})`} /></svg><p className="font-playfair text-[34px] leading-none mt-2">{fmt(v, 1)}%</p><Small><b>{y}</b>. {w}</Small></div>)}</div>
          </div>
        ))}
      </div>
    </StoryPanel>
  );
}
export function CensusCalendar() {
  const day = 86400000, start = Date.UTC(2027, 0, 1);
  const M: [string, number, number][] = [["January 2027", 0, 31], ["February 2027", 31, 28], ["March 2027", 59, 7]];
  const kind = (i: number) => (i >= 9 && i <= 23 ? 1 : i >= 24 && i <= 58 ? 2 : i >= 59 && i <= 63 ? 3 : 0);
  const C = ["#ffffff55", "#2360d8", "#ea580c", "#12263f"], N = ["", "Fill the form online", "Enumerator visits homes", "Final check"];
  return (
    <StoryPanel theme={T.petal} title="Fill it online from 10 to 24 January, or wait for the visit" deck="Census dates for most of India. Four states finished their online window in November." source="Notification of 30 October 2026, as reported by PTI and Daily Pioneer." note="These dates cover every state and territory except Uttar Pradesh, Punjab, Goa, Uttarakhand and the snow bound areas, which had earlier dates. Manipur's dates are not announced yet.">
      <Keys className="mb-6" items={[1, 2, 3].map((k) => ({ c: C[k], t: N[k] }))} />
      <div className="grid sm:grid-cols-3 gap-8">
        {M.map(([n, off, len]) => { const lead = (new Date(start + off * day).getUTCDay() + 6) % 7; return (
          <div key={n}><p className="font-playfair text-[28px] leading-none mb-3">{n}</p>
            <div className="grid grid-cols-7 gap-1 text-center font-plex text-[13px]" aria-hidden>
              {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <span key={i} className="pb-1 font-semibold">{d}</span>)}
              {Array.from({ length: lead }, (_, i) => <span key={`l${i}`} />)}
              {Array.from({ length: len }, (_, i) => { const k = kind(off + i); return <span key={i} className="aspect-square flex items-center justify-center rounded-[4px]" style={{ background: C[k], color: k ? "#ffffff" : "#12263f" }} data-tip={k ? `${i + 1} ${n}|${N[k]}` : undefined}>{i + 1}</span>; })}
            </div>
          </div>
        ); })}
      </div>
    </StoryPanel>
  );
}
