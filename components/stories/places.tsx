import coast from "@/data/gujarat-coast-rulers.json";
import shapes from "@/data/greenland-congo-shapes.json";
import areas from "@/data/mercator-areas.json";
import { T } from "@/components/stage/themes";
import { Big, Mid, Name, Small, fmt, r2 } from "@/components/stage/kit";
import StoryPanel from "./StoryPanel";

export function CoastRulers() {
  const C = ["#ea580c", "#2360d8", "#9dbbf2"];
  return (
    <StoryPanel theme={T.lagoon} title="Same coast, three rulers, three lengths" deck="The coast of Gujarat measured by SankhyaIQ on one map. A long ruler jumps across the gulfs. A short one follows them in." source="Measured by SankhyaIQ on Census 2011 district boundaries by DataMeet (CC BY 4.0)." note="These lengths show the effect only. They depend on this map and are not official figures.">
      <div className="grid sm:grid-cols-3 gap-8">
        {coast.rulers.map((r, i) => (
          <div key={r.ruler} data-tip={`${fmt(r.km)} km|With a ${r.ruler} km ruler`}>
            <svg viewBox={`-14 -14 ${coast.width + 28} ${coast.height + 28}`} className="w-full h-auto" role="img" aria-label={`Gujarat coast with a ${r.ruler} km ruler: ${r.km} km`}>
              <polyline points={coast.rulers[2].pts.map((p) => p.join(",")).join(" ")} fill="none" stroke="#12263f" strokeOpacity={i === 2 ? 0 : 0.22} strokeWidth={5} />
              <polyline points={r.pts.map((p) => p.join(",")).join(" ")} fill="none" stroke={C[i]} strokeWidth={i === 2 ? 7 : 9} strokeLinejoin="round" strokeLinecap="round" />
              {i < 2 && r.pts.map((p, k) => <circle key={k} cx={p[0]} cy={p[1]} r={i ? 9 : 13} fill={C[i]} />)}
            </svg>
            <Mid className="mt-3" c={C[i]}>{fmt(r.km)} km</Mid><Name>{r.ruler} km ruler</Name>
          </div>
        ))}
      </div>
    </StoryPanel>
  );
}

const COAST: [string, number, string][] = [["Andaman and Nicobar", 3083.5, "#ea580c"], ["Gujarat", 2340.62, "#f8b48a"], ["Tamil Nadu", 1068.69, "#a63c05"], ["Andhra Pradesh", 1053.07, "#0b8f63"], ["Maharashtra", 877.97, "#8fd0b7"], ["West Bengal", 721.02, "#2360d8"], ["Kerala", 600.15, "#9dbbf2"], ["Odisha", 574.71, "#153f96"], ["Karnataka", 343.3, "#07583d"], ["Goa", 193.95, "#12263f"], ["Lakshadweep", 144.8, "#ffffff"], ["Daman and Diu", 54.38, "#c9d3df"], ["Puducherry", 42.65, "#4c5a6e"]];
export function CoastCoil() {
  // One rope, wound from the outside in. Length along the rope is the length of coast.
  const total = COAST.reduce((a, c) => a + c[1], 0);
  const R0 = 285, gap = 34, turns = 5;
  const pts: [number, number, number][] = [];
  let len = 0;
  for (let i = 0; i <= turns * 360; i++) {
    const a = (i / 180) * Math.PI - Math.PI / 2, r = R0 - (gap * i) / 360, p: [number, number] = [Math.cos(a) * r, Math.sin(a) * r];
    if (i) len += Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]);
    pts.push([p[0], p[1], len]);
  }
  let from = 0;
  const parts = COAST.map(([n, km, c]) => {
    const a = from, b = from + (km / total) * len; from = b;
    const seg = pts.filter((p) => p[2] >= a - 2 && p[2] <= b - 3);
    return { n, km, c, d: seg.map((p, i) => `${i ? "L" : "M"}${r2(p[0])} ${r2(p[1])}`).join("") };
  });
  return (
    <StoryPanel theme={T.storm} title="India's coast, wound up like a rope" deck={`${fmt(total, 0)} km in one coil. Each colour is a state or union territory and its length along the rope is its length of coast.`} source="Survey of India and National Hydrographic Office, Length of Coastline of India.">
      <div className="grid lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] gap-10 items-center">
        <svg viewBox="-305 -305 610 610" className="w-full h-auto" role="img" aria-label={COAST.map((c) => `${c[0]} ${fmt(c[1], 0)} km`).join(", ")}>
          {parts.map((p) => <path key={p.n} d={p.d} fill="none" stroke={p.c} strokeWidth={23} strokeLinejoin="round" data-tip={`${fmt(p.km, 1)} km|${p.n}`} />)}
          <text textAnchor="middle" y="14" fontSize="54" fill="#ffffff" style={{ fontFamily: "var(--font-playfair)" }}>{fmt(total, 0)}</text>
          <text textAnchor="middle" y="40" fontSize="17" fill="#4c5a6e">km</text>
        </svg>
        <ul className="grid grid-cols-1 gap-y-1.5">
          {COAST.map(([n, km, c]) => <li key={n} className="flex items-baseline gap-3 border-b border-white/15 pb-1.5"><span className="w-3.5 h-3.5 rounded-full self-center shrink-0" style={{ background: c }} /><Name className="flex-1">{n}</Name><span className="font-playfair text-[22px] leading-none">{fmt(km, 1)}</span></li>)}
        </ul>
      </div>
    </StoryPanel>
  );
}

type Sh = { d: string; b: number[][] };
export function RealSize() {
  const g = shapes["Greenland"], c = shapes["Dem. Rep. Congo"];
  const H = g.merc.b[1][1] - g.merc.b[0][1];
  const Shape = ({ s, fill, x }: { s: Sh; fill: string; x: number }) => <path d={s.d} transform={`translate(${r2(x - s.b[0][0])} ${r2(H - s.b[1][1])})`} fill={fill} />;
  const w = (s: Sh) => s.b[1][0] - s.b[0][0];
  const a = [g.merc, c.merc, g.ea, c.ea] as unknown as Sh[];
  const xs = [0, w(a[0]) + 12, w(a[0]) + w(a[1]) + 56, w(a[0]) + w(a[1]) + w(a[2]) + 66];
  const W = xs[3] + w(a[3]);
  return (
    <StoryPanel theme={T.petal} title="The map makes Greenland a giant. The globe does not" deck="Greenland and the Democratic Republic of the Congo, drawn at one scale throughout." source="Natural Earth boundaries. Areas and projections computed by SankhyaIQ with d3-geo.">
      <svg viewBox={`-2 -2 ${W + 4} ${H + 4}`} className="w-full h-auto" role="img" aria-label="Greenland and DR Congo on the Mercator map and at true relative size">
        <rect x={xs[2] - 24} y="-2" width="0.8" height={H + 4} fill="#12263f" opacity="0.3" />
        <g data-tip="Greenland|On the Mercator map|16 times too large"><Shape s={a[0]} x={xs[0]} fill="#2360d8" /></g>
        <g data-tip="DR Congo|On the Mercator map|Almost true to size"><Shape s={a[1]} x={xs[1]} fill="#ea580c" /></g>
        <g data-tip="2.15 million sq km|Greenland, true size"><Shape s={a[2]} x={xs[2]} fill="#2360d8" /></g>
        <g data-tip="2.33 million sq km|DR Congo, true size"><Shape s={a[3]} x={xs[3]} fill="#ea580c" /></g>
      </svg>
      <div className="flex mt-4">
        <div style={{ width: `${((xs[2] - 20) / W) * 100}%` }}><Name>On most web maps</Name><Small>Mercator projection</Small></div>
        <div><Name>True size</Name><Small>Equal area projection</Small></div>
      </div>
      <div className="flex gap-8 mt-6"><Name className="flex items-center gap-2"><span className="w-3.5 h-3.5 rounded-full bg-[#2360d8]" />Greenland</Name><Name className="flex items-center gap-2"><span className="w-3.5 h-3.5 rounded-full bg-[#ea580c]" />DR Congo</Name></div>
    </StoryPanel>
  );
}
const PICK = ["Greenland", "Canada", "Finland", "Russia", "United Kingdom", "United States of America", "Australia", "India", "Brazil", "Dem. Rep. Congo"];
const SH: Record<string, string> = { "United States of America": "United States", "Dem. Rep. Congo": "DR Congo" };
export function Balloons() {
  const list = areas.filter((a) => PICK.includes(a.name)).sort((a, b) => b.ratio - a.ratio);
  const C = ["#ea580c", "#f8b48a", "#a63c05", "#0b8f63", "#8fd0b7", "#2360d8", "#9dbbf2", "#12263f", "#153f96", "#07583d"];
  return (
    <StoryPanel theme={T.cobalt} title="How much the map blows each country up" deck="The dark dot is the country's true size. The balloon is what a Mercator map draws. Everything is shown per unit of true area, so every dot is the same." source="Natural Earth boundaries. Calculations by SankhyaIQ.">
      <div className="flex flex-wrap items-end justify-center gap-x-9 gap-y-9">
        {list.map((a, i) => {
          const d = Math.sqrt(a.ratio) * 58;
          return (
            <div key={a.name} className="text-center" data-tip={`${fmt(a.ratio, 1)} times|${SH[a.name] ?? a.name}|Drawn larger than true size`}>
              <div className="relative mx-auto rounded-full grid place-items-center" style={{ width: d, height: d, background: C[i] }}><span className="block rounded-full bg-[#e8edf3]" style={{ width: 58, height: 58, maxWidth: "100%" }} /></div>
              <span className="block w-px h-6 bg-white/70 mx-auto" />
              <Mid className="!text-[34px]">{fmt(a.ratio, 1)}×</Mid><Name>{SH[a.name] ?? a.name}</Name>
            </div>
          );
        })}
      </div>
    </StoryPanel>
  );
}

const EV: [string, number, number][] = [["Uttar Pradesh", 377526, 23], ["Maharashtra", 246221, 16], ["Karnataka", 173559, 2], ["Tamil Nadu", 137699, 36], ["Bihar", 113645, 18], ["Madhya Pradesh", 107230, 39], ["Rajasthan", 106963, 7]];
export function EvCables() {
  return (
    <StoryPanel theme={T.lime} title="Seven states plug in nearly two thirds of India's EVs" deck="Electric vehicles registered in FY2025. The longer the cable, the more vehicles. The badge shows growth on FY2024." source="Vahan dashboard, MoRTH, data as of 6 April 2025, compiled by Autocar Professional." note="All vehicle types. States with more than one lakh EVs. Telangana data was not on Vahan for this period, so it is not ranked.">
      <ul className="space-y-5">
        {EV.map(([n, v, g]) => (
          <li key={n} data-tip={`${fmt(v)}|EVs registered in ${n}|Up ${g}% on FY2024`}>
            <div className="flex items-baseline gap-3 mb-1"><Name>{n}</Name><span className="font-playfair text-[26px] leading-none">{fmt(v)}</span></div>
            <div className="flex items-center">
              <span className="flex items-center" style={{ width: `${(v / 377526) * 78}%` }}><span className="w-1.5 sm:w-4 h-7 rounded-l-[6px] bg-[#12263f]" /><span className="h-[9px] flex-1 bg-[#2360d8]" />
              <svg viewBox="0 0 54 34" className="h-[34px] w-[54px] shrink-0" aria-hidden><path d="M0 12h8V8a6 6 0 0 1 6-6h20v30H14a6 6 0 0 1-6-6v-4H0Z" fill="#12263f" /><path d="M34 8h16v5H34ZM34 21h16v5H34Z" fill="#0b8f63" /></svg></span>
              <span className="ml-1.5 rounded-full px-3 py-1 font-plex text-[15px] font-semibold text-white whitespace-nowrap" style={{ background: g >= 30 ? "#ea580c" : "#12263f" }}>+{g}%</span>
            </div>
          </li>
        ))}
      </ul>
    </StoryPanel>
  );
}
const SCOOT = "M27 3h6l1 2h-4l4 12a6 6 0 1 1-3 .6L29 13c-3 1-5 4-6 8H14a6 6 0 1 1-11.500-1C2 15 5 12 9 12h9c2 0 3-1 4-2l5.500-1ZM8 18.500a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm26 1a2.800 2.800 0 1 0 0 5.600 2.800 2.800 0 0 0 0-5.600Z";
const AUTO = "M4 6C10 1 24 0 31 3c4 3 7 9 8 14l1 5h-3a5 5 0 0 0-9.600 0H15.600A5 5 0 0 0 6 22H2V12Zm5 2v7h9V6c-4 0-7 1-9 2Zm13-2v9h12c-1-4-3-7-5-8.500Zm-11 14a3.600 3.600 0 1 1 0 7.200 3.600 3.600 0 0 1 0-7.200Zm21.500 0a3.600 3.600 0 1 1 0 7.200 3.600 3.600 0 0 1 0-7.200Z";
const VAN = "M2 5h22v3h7l7 7v7h-3a4.500 4.500 0 0 0-9 0H15a4.500 4.500 0 0 0-9 0H2Zm24 6v5h7.500l-4-5Zm-15.500 8a3.400 3.400 0 1 1 0 6.800 3.400 3.400 0 0 1 0-6.800Zm20 0a3.400 3.400 0 1 1 0 6.800 3.400 3.400 0 0 1 0-6.800Z";
export function EvHundred() {
  const kinds = [{ n: 58, d: SCOOT, c: "#ea580c", t: "Two wheelers", v: "57.8%" }, { n: 29, d: AUTO, c: "#0b8f63", t: "Passenger three wheelers", v: "29.0%" }, { n: 13, d: VAN, c: "#f8b48a", t: "Cars, buses, goods vehicles and the rest", v: "13.2%" }];
  const seq = kinds.flatMap((k) => Array(k.n).fill(k) as typeof kinds);
  return (
    <StoryPanel theme={T.plum} title="Of 100 EVs sold, 87 are scooters, bikes or passenger autos" deck="Share of electric vehicle sales in FY2026. One picture is one vehicle in a hundred." source="JMK Research, Annual India EV Report Card FY2026." note="JMK reports that electric car sales grew 86% in FY2026. The last group is what remains after the first two.">
      <div className="grid grid-cols-10 sm:[grid-template-columns:repeat(20,minmax(0,1fr))] gap-x-1.5 gap-y-3">
        {seq.map((k, i) => <svg key={i} viewBox="0 0 42 28" className="w-full h-auto" data-tip={`${k.v}|${k.t}`} aria-hidden><path d={k.d} fill={k.c} fillRule="evenodd" /></svg>)}
      </div>
      <div className="grid sm:grid-cols-3 gap-5 mt-8">{kinds.map((k) => <div key={k.t}><Mid c={k.c}>{k.v}</Mid><Name>{k.t}</Name></div>)}</div>
    </StoryPanel>
  );
}
export function CoastHeadline() {
  return (
    <StoryPanel theme={T.marigold} title="India's coast grew by 3,582 km without gaining any land" deck="Official length of the coastline, before and after it was measured again." source="Survey of India and National Hydrographic Office.">
      <div className="space-y-7">
        {([["7,516.6 km", "Used since the 1970s", 7516.6, "#2360d8"], ["11,098.8 km", "Measured again, adopted in 2024 and 2025", 11098.8, "#ea580c"]] as [string, string, number, string][]).map(([v, l, n, c], i) => (
          <div key={v} data-tip={`${v}|${l}`}>
            <svg viewBox="0 0 1000 60" preserveAspectRatio="none" className="h-14 block" style={{ width: `${(n / 11098.8) * 100}%` }} aria-hidden>
              <path d={Array.from({ length: i ? 101 : 13 }, (_, k) => `${k ? "L" : "M"}${r2((k / (i ? 100 : 12)) * 1000)} ${i ? 30 + (k % 2 ? 20 : -20) * (0.5 + ((k * 7) % 5) / 8) : 30 + (k % 2 ? 9 : -9)}`).join("")} fill="none" stroke={c} strokeWidth="7" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
            </svg>
            <div className="flex flex-wrap items-baseline gap-x-4 mt-2"><Mid c={i ? "#f8b48a" : c}>{v}</Mid><Name>{l}</Name></div>
          </div>
        ))}
        <div className="flex items-baseline gap-4"><Big>+47.7%</Big></div>
      </div>
    </StoryPanel>
  );
}
