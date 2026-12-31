import type { ReactNode } from "react";
import { Bars, Columns, Facts, Legend, Timeline, Waffle, type PlateSpec } from "./kit";

export const meta = {
  title: "India on wheels, in fifteen charts",
  intro: "What India buys, what the world is switching to and the physics that sets the limits.",
};

// Typical stopping distances on a dry road: thinking distance plus braking distance, in metres.
const STOPPING = [
  { kmh: 32, think: 6, brake: 6 },
  { kmh: 48, think: 9, brake: 14 },
  { kmh: 64, think: 12, brake: 24 },
  { kmh: 80, think: 15, brake: 38 },
  { kmh: 97, think: 18, brake: 55 },
  { kmh: 113, think: 21, brake: 75 },
];

// ─── Drawings for plates 11 to 15 ───────────────────────────────────────────

const V = ({ s, c = "var(--ink)", w = 500, a = "start", cond = false, ...r }: { s: number; c?: string; w?: number; a?: "start" | "middle" | "end"; cond?: boolean; x: number; y: number; children: ReactNode }) => (
  <text fontSize={s} fill={c} fontWeight={w} textAnchor={a} className={cond ? "font-playfair" : "font-plex"} {...r} />
);

const f1 = (n: number) => Number(n.toFixed(1));

// 100 people on their way to work, Census 2011. Each figure is one of them
function Commute() {
  const X = 116, W = 344;
  const row = (n: number, pitch: number, x: number) => Array.from({ length: n }, (_, i) => f1(x + pitch * (i + 0.5)));
  const walker = (x: number, y: number, c: string) => (
    <g key={`w${x}-${y}`} transform={`translate(${x} ${y})`} stroke={c} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <circle cy={-25} r={3.9} fill={c} stroke="none" />
      <path d="M0 -17.5V-11" strokeWidth={6.4} />
      <path d="M-0.6 -10.5L-4.6 -0.8M0.8 -10.5L4.6 -5.4L3.6 -0.8" strokeWidth={3.1} />
      <path d="M-1.6 -18L-5.8 -12M1.6 -18L6 -13.4" strokeWidth={2.4} />
    </g>
  );
  const cyclist = (x: number, y: number) => (
    <g key={`c${x}-${y}`} transform={`translate(${x} ${y})`} stroke="var(--strong)" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <g strokeWidth={1.7}>
        <circle cx={-8.6} cy={-6.6} r={6} />
        <circle cx={8.6} cy={-6.6} r={6} />
        <path d="M-8.6 -6.6L-3.4 -14.4H5.8L8.6 -6.6M-3.4 -14.4L0.6 -6.6L5.8 -14.4M5 -17.6H8.8" />
      </g>
      <circle cx={2.8} cy={-28.2} r={3.7} fill="var(--strong)" stroke="none" />
      <path d="M-3.4 -17L0.4 -22.6" strokeWidth={5} />
      <path d="M1 -22.4L7 -18.2M-3 -16.4L2 -12.4L0.8 -6.8" strokeWidth={2.5} />
    </g>
  );
  const rider = (x: number, y: number) => (
    <g key={`r${x}-${y}`} transform={`translate(${x} ${y})`} stroke="var(--deep)" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <circle cx={-9.4} cy={-5.2} r={4.3} strokeWidth={2.4} />
      <circle cx={10} cy={-5.2} r={4.3} strokeWidth={2.4} />
      <path d="M-13 -11.4H-3.4L0 -7H5.4L8.4 -18.4H11.6" strokeWidth={3.6} />
      <circle cx={-2.4} cy={-28} r={4.1} fill="var(--deep)" stroke="none" />
      <path d="M-4.8 -14.6L-3.4 -21.4" strokeWidth={5.6} />
      <path d="M-2.8 -20.8L6.4 -17.2M-4 -13.4L2.2 -12L2.6 -8" strokeWidth={2.6} />
    </g>
  );
  // a window with somebody in it
  const seat = (x: number, y: number, c: string, w = 17, h = 18) => (
    <g key={`s${x}-${y}`}>
      <rect x={f1(x - w / 2)} y={y} width={w} height={h} rx={2.5} fill="#fff" />
      <circle cx={x} cy={y + 7.2} r={3.7} fill={c} />
      <path d={`M${f1(x - 6)} ${y + h}a6 5.8 0 0 1 12 0z`} fill={c} />
    </g>
  );
  const wheel = (x: number, y: number, r: number) => (
    <g key={`o${x}-${y}`}>
      <circle cx={x} cy={y} r={r} fill="var(--ink)" />
      <circle cx={x} cy={y} r={r * 0.42} fill="#fff" />
    </g>
  );
  const lane = (y: number, n: string, t: string, big = false) => (
    <g>
      <V x={0} y={y + 28} s={34} w={600} cond c={big ? "var(--hl)" : "var(--ink)"}>{n}</V>
      <V x={0} y={y + 49} s={18.5}>{t}</V>
    </g>
  );
  const foot = (x: number, n: string, t: string) => (
    <text x={x} y={390} className="font-plex" fontSize={18.5} fill="var(--ink)" fontWeight={500}>
      <tspan className="font-playfair" fontSize={27} fontWeight={600}>{n}</tspan>
      <tspan dx={5}>{t}</tspan>
    </text>
  );
  return (
    <svg viewBox="0 0 460 396" className="w-full h-auto" role="img" aria-label="Of 100 people who travelled to work in 2011, 33 walked, 19 cycled, 18 rode a two wheeler, 16 took a bus, 5 a train, 4 a shared auto or taxi, 4 a car and 1 went another way">
      {[70, 146, 222, 292].map((y) => <line key={y} x1={0} x2={460} y1={y} y2={y} stroke="var(--pale)" strokeWidth={2} strokeDasharray="10 8" />)}
      {lane(4, "33", "walked", true)}
      {row(16, W / 17, X + W / 34).map((x) => walker(x, 34, "var(--hl)"))}
      {row(17, W / 17, X).map((x) => walker(x, 63, "var(--hl)"))}
      {lane(80, "19", "cycled")}
      {row(10, W / 10, X).map((x) => cyclist(x, 108))}
      {row(9, W / 10, X + W / 20).map((x) => cyclist(x, 141))}
      {lane(156, "18", "two wheeler")}
      {row(9, W / 9.4, X).map((x) => rider(x, 184))}
      {row(9, W / 9.4, X + 14).map((x) => rider(x, 217))}
      {lane(228, "16", "bus")}
      <path d={`M${X + 8} 232H${X + W - 14}q12 0 14 14v22q0 8 -8 8H${X}V240q0 -8 8 -8z`} fill="var(--strong)" />
      {row(16, 19.6, X + 5).map((x) => seat(x, 239, "var(--deep)"))}
      <path d={`M${X + W - 21} 239h6q9 1 12 12v6h-18z`} fill="#fff" />
      <rect x={X} y={264} width={W} height={4} fill="var(--soft)" />
      {[X + 44, X + 280].map((x) => wheel(x, 277, 8))}
      <path d="M8 308H104q10 0 12 12v24q0 4 -4 4H4q-4 0 -4 -4V316q0 -8 8 -8z" fill="var(--deep)" />
      {row(5, 21, 4).map((x) => seat(x, 315, "var(--strong)"))}
      <path d="M-4 357H120" stroke="var(--muted)" strokeWidth={3} />
      {[18, 34, 82, 98].map((x) => wheel(x, 350, 5.6))}
      {[156, 214].map((x) => (
        <g key={x}>
          <path d={`M${x} 346V324q2 -16 16 -16h17q10 0 14 14l4 12q3 2 3 6v6z`} fill="var(--alt)" />
          {seat(x + 14, 313, "var(--alt)", 14, 17)}
          {seat(x + 30, 313, "var(--alt)", 14, 17)}
          {wheel(x + 11, 350, 6)}
          {wheel(x + 44, 350, 6)}
        </g>
      ))}
      <path d="M296 346v-14q0 -6 7 -7l9 -2 9 -13q2 -3 6 -3h24q4 0 7 3l12 14 10 2q6 1 6 8v12z" fill="var(--mid)" />
      {seat(326.5, 311, "var(--mid)", 15, 14)}
      {seat(343, 311, "var(--mid)", 15, 14)}
      <path d="M359 324.5l-4 -13.5h1.5q2 0 4 2.5l8.5 11z" fill="#fff" />
      {wheel(314, 350, 6.6)}
      {wheel(368, 350, 6.6)}
      <circle cx={430} cy={322.5} r={4.6} fill="var(--soft)" />
      <path d="M423 336a7 9 0 0 1 14 0z" fill="var(--soft)" />
      <path d="M404 337H456q-4 16 -14 16H418q-10 0 -14 -16z" fill="var(--soft)" />
      {foot(0, "5", "train")}
      {foot(156, "4", "auto or taxi")}
      {foot(302, "4", "car")}
      {foot(390, "1", "other")}
    </svg>
  );
}

// 24 units go into the battery. Each clock face is 12 hours and the slice is the time taken
const CHARGERS = [
  { kw: 3.3, time: "7 h 16 min", kind: "3.3 kW, slow AC" },
  { kw: 7, time: "3 h 26 min", kind: "7 kW, AC" },
  { kw: 22, time: "1 h 5 min", kind: "22 kW, AC" },
  { kw: 50, time: "29 min", kind: "50 kW, DC" },
  { kw: 100, time: "14 min", kind: "100 kW, DC" },
];
function ChargeClocks() {
  const at = (i: number) => [66 + 134 * (i % 3), 62 + 190 * Math.floor(i / 3)];
  return (
    <svg viewBox="0 0 400 362" className="w-full h-auto" role="img" aria-label={"Time to add 24 units to a car battery: " + CHARGERS.map((c) => `${c.kind} ${c.time}`).join(", ")}>
      <rect x={52} y={6} width={28} height={12} rx={3} fill="var(--ink)" />
      <rect x={36} y={14} width={60} height={104} rx={9} fill="#fff" stroke="var(--ink)" strokeWidth={5} />
      <rect x={42} y={92.6} width={48} height={19.4} rx={2} fill="var(--soft)" />
      <rect x={42} y={36.4} width={48} height={54.2} rx={2} fill="var(--strong)" />
      <path d="M69.5 44L56 67h9l-3 18 14 -24h-9z" fill="#fff" />
      <V x={64} y={145} s={21} w={600} a="middle" cond>20% to 80%</V>
      <V x={64} y={167} s={16.5} a="middle" c="var(--muted)">24 units</V>
      {CHARGERS.map((c, i) => {
        const [x, y] = at(i + 1), R = 54, ang = (24 / c.kw / 12) * 2 * Math.PI, col = i === 0 ? "var(--hl)" : "var(--strong)";
        return (
          <g key={c.kw}>
            <circle cx={x} cy={y} r={R + 3} fill="#fff" stroke="var(--ink)" strokeWidth={5} />
            <path d={`M${x} ${y}V${y - R + 3}A${R - 3} ${R - 3} 0 ${ang > Math.PI ? 1 : 0} 1 ${f1(x + (R - 3) * Math.sin(ang))} ${f1(y - (R - 3) * Math.cos(ang))}Z`} fill={col} />
            {Array.from({ length: 12 }, (_, k) => {
              const a = (k * Math.PI) / 6, q = k % 3 === 0 ? 11 : 7;
              return <line key={k} x1={f1(x + (R - 2) * Math.sin(a))} y1={f1(y - (R - 2) * Math.cos(a))} x2={f1(x + (R - 2 - q) * Math.sin(a))} y2={f1(y - (R - 2 - q) * Math.cos(a))} stroke={a < ang && k > 0 ? "#fff" : "var(--ink)"} strokeWidth={k % 3 === 0 ? 3 : 2} />;
            })}
            <circle cx={x} cy={y} r={4.5} fill="var(--ink)" />
            <V x={x} y={y + 84} s={24} w={600} a="middle" cond c={i === 0 ? "var(--hl)" : "var(--ink)"}>{c.time}</V>
            <V x={x} y={y + 105} s={16.5} a="middle" c="var(--muted)">{c.kind}</V>
          </g>
        );
      })}
    </svg>
  );
}

// Shoe prints. One outline for all, scaled so that the area follows the grams
const PRINTS = [
  { n: "Train", g: 30.92, x: 26 },
  { n: "Bus", g: 101.51, x: 92 },
  { n: "Motorbike", g: 113.67, x: 169 },
  { n: "Petrol car", g: 161.52, x: 256 },
  { n: "Flight", g: 229.28, x: 352 },
];
function CarbonPrints() {
  const base = 250;
  return (
    <svg viewBox="0 0 400 284" className="w-full h-auto" role="img" aria-label={"Grams of carbon dioxide equivalent for one passenger over one kilometre: " + PRINTS.map((p) => `${p.n} ${Math.round(p.g)}`).join(", ")}>
      {PRINTS.map((p, i) => {
        const k = 2.04 * Math.sqrt(p.g / 229.28), hot = p.n === "Flight";
        return (
          <g key={p.n}>
            <g transform={`translate(${p.x} ${base}) scale(${(i % 2 ? -k : k).toFixed(4)} ${k.toFixed(4)})`} fill={hot ? "var(--hl)" : "var(--strong)"}>
              <path d="M-3 -100C12 -101 20 -88 20 -73C20 -60 15 -52 14 -40C13.6 -36 -12 -36 -12.6 -40C-14 -52 -20 -60 -20 -76C-20 -90 -14 -99 -3 -100Z" />
              <path d="M-12 -30C-12 -32.5 13.4 -32.5 13.4 -30C14.5 -18 12.5 -1 0.5 0C-11 1 -13.5 -18 -12 -30Z" />
              <path d="M-13 -84Q0 -90 14 -84M-15.5 -74Q0 -80 16 -74M-14.5 -64Q0 -70 15 -64M-11.5 -54Q0 -60 11.5 -54M-8 -20Q0 -24 9 -20M-7 -11Q0 -15 7.5 -11" stroke="#fff" strokeWidth={2} fill="none" opacity={0.55} strokeLinecap="round" />
            </g>
            <V x={p.x} y={f1(base - 100 * k - 11)} s={26} w={600} a="middle" cond c={hot ? "var(--hl)" : "var(--ink)"}>{`${Math.round(p.g)} g`}</V>
            <V x={p.x} y={276} s={17} a="middle">{p.n}</V>
          </g>
        );
      })}
    </svg>
  );
}

// Half dial. Angles follow the gigawatts on 30 November 2026
const POWER = [
  { n: "Coal, gas and diesel", v: 250.87, c: "var(--ink)", t: "44%" },
  { n: "Nuclear", v: 8.78, c: "var(--alt)" },
  { n: "Hydro, large and small", v: 57.5, c: "var(--soft)", t: "10%", tc: "var(--ink)" },
  { n: "Bio energy", v: 11.89, c: "var(--deep)" },
  { n: "Wind", v: 59.77, c: "var(--strong)", t: "10%" },
  { n: "Solar", v: 180.54, c: "var(--hl)", t: "32%" },
];
function PowerDial() {
  const cx = 200, cy = 190, R = 184, r = 112, total = 569.35;
  const pt = (q: number, a: number) => `${f1(cx + q * Math.sin(a))} ${f1(cy - q * Math.cos(a))}`;
  let acc = 0;
  return (
    <svg viewBox="0 0 400 382" className="w-full h-auto" role="img" aria-label={"Power capacity of India in gigawatts: " + POWER.map((p) => `${p.n} ${p.v}`).join(", ")}>
      {POWER.map((p) => {
        const a = (acc / total - 0.5) * Math.PI, b = ((acc + p.v) / total - 0.5) * Math.PI, m = (a + b) / 2;
        acc += p.v;
        return (
          <g key={p.n}>
            <path d={`M${pt(R, a)}A${R} ${R} 0 0 1 ${pt(R, b)}L${pt(r, b)}A${r} ${r} 0 0 0 ${pt(r, a)}Z`} fill={p.c} stroke="var(--wash)" strokeWidth={2.5} />
            {p.t && <V x={f1(cx + 149 * Math.sin(m))} y={f1(cy - 149 * Math.cos(m) + (p.v > 100 ? 10 : 7))} s={p.v > 100 ? 31 : 19} w={600} a="middle" cond c={p.tc ?? "#fff"}>{p.t}</V>}
          </g>
        );
      })}
      <V x={200} y={150} s={62} w={600} a="middle" cond>56%</V>
      <V x={200} y={176} s={17} a="middle" c="var(--muted)">no fossil fuel</V>
      {[...POWER].reverse().map((p, i) => (
        <g key={p.n}>
          <rect x={6} y={216 + i * 28} width={16} height={16} rx={3} fill={p.c} />
          <V x={32} y={230 + i * 28} s={18} w={p.n === "Solar" ? 600 : 500}>{p.n}</V>
          <V x={394} y={230 + i * 28} s={18} w={600} a="end">{`${p.v.toFixed(1)} GW`}</V>
        </g>
      ))}
    </svg>
  );
}

// All roads of India as one trip of 100 km, to scale along the bends
const ROADS = [
  { n: "National highways", v: 2.1, len: 132995, c: "var(--hl)" },
  { n: "State highways", v: 2.8, len: 178749, c: "var(--ink)" },
  { n: "Project roads", v: 6.1, len: 386954, c: "var(--alt)" },
  { n: "City and town roads", v: 8.6, len: 548394, c: "var(--mid)" },
  { n: "District roads", v: 9.7, len: 616964, c: "var(--deep)" },
  { n: "Village roads", v: 70.7, len: 4495948, c: "var(--strong)" },
];
function RoadTrip() {
  const T = 6360004, rr = 29, y0 = 20, xa = 18, xb = 353, xl = 47;
  // straight, bend, straight, bend, straight, bend, straight
  const parts: { l: number; p: (u: number) => [number, number] }[] = [
    { l: xb - xa, p: (u) => [xa + u, y0] },
    { l: Math.PI * rr, p: (u) => [xb + rr * Math.sin(u / rr), y0 + rr - rr * Math.cos(u / rr)] },
    { l: xb - xl, p: (u) => [xb - u, y0 + 2 * rr] },
    { l: Math.PI * rr, p: (u) => [xl - rr * Math.sin(u / rr), y0 + 3 * rr - rr * Math.cos(u / rr)] },
    { l: xb - xl, p: (u) => [xl + u, y0 + 4 * rr] },
    { l: Math.PI * rr, p: (u) => [xb + rr * Math.sin(u / rr), y0 + 5 * rr - rr * Math.cos(u / rr)] },
    { l: xb - xa, p: (u) => [xb - u, y0 + 6 * rr] },
  ];
  const all = parts.reduce((s, q) => s + q.l, 0);
  const at = (d: number) => {
    let left = d;
    for (const q of parts) { if (left <= q.l) return q.p(left); left -= q.l; }
    return parts[6].p(parts[6].l);
  };
  const cut = (a: number, b: number) => {
    const n = Math.max(2, Math.ceil((b - a) / 4));
    return Array.from({ length: n + 1 }, (_, i) => at(a + ((b - a) * i) / n)).map(([x, y], i) => `${i ? "L" : "M"}${f1(x)} ${f1(y)}`).join("");
  };
  let acc = 0;
  return (
    <svg viewBox="0 0 400 392" className="w-full h-auto" role="img" aria-label={"Out of every 100 km of road in India: " + ROADS.map((r) => `${r.n} ${r.v} km`).join(", ")}>
      {ROADS.map((r) => {
        const a = (acc / T) * all, b = ((acc + r.len) / T) * all;
        acc += r.len;
        return <path key={r.n} d={cut(a, b)} fill="none" stroke={r.c} strokeWidth={32} strokeLinejoin="round" />;
      })}
      <path d={cut(6, all - 14)} fill="none" stroke="#fff" strokeWidth={2.5} strokeDasharray="13 10" />
      <rect x={70} y={y0 + 4 * rr - 15} width={260} height={30} fill="var(--strong)" />
      <V x={200} y={y0 + 4 * rr + 8} s={23} w={600} a="middle" cond c="#fff">71 km of village roads</V>
      {ROADS.map((r, i) => (
        <g key={r.n}>
          <rect x={6} y={226 + i * 28} width={16} height={16} rx={3} fill={r.c} />
          <V x={32} y={240 + i * 28} s={18} w={i === 0 ? 600 : 500}>{r.n}</V>
          <V x={394} y={240 + i * 28} s={18} w={600} a="end">{`${r.v.toFixed(1)} km`}</V>
        </g>
      ))}
    </svg>
  );
}

export const plates: PlateSpec[] = [
  {
    topic: "Sales",
    wide: true,
    title: "India bought 2.83 crore vehicles in a year",
    deck: "Each square is 1% of the vehicles sold in India in FY2026.",
    takeaway: "Every segment set a record. Two-wheelers were 77 of every 100 vehicles sold.",
    source: "Society of Indian Automobile Manufacturers (SIAM), domestic sales for FY2026.",
    visual: (
      <Waffle
        size={220}
        parts={[
          { label: "Two-wheelers", value: 217.06, display: "217.06 lakh", shade: "strong" },
          { label: "Passenger vehicles", value: 46.43, display: "46.43 lakh", shade: "hl" },
          { label: "Commercial vehicles", value: 10.8, display: "10.80 lakh", shade: "deep" },
          { label: "Three-wheelers", value: 8.36, display: "8.36 lakh", shade: "soft" },
        ]}
      />
    ),
  },
  {
    topic: "Exports",
    title: "66.5 lakh vehicles left India in a year",
    deck: "Vehicles exported from India in FY2026, by type.",
    takeaway: "Exports rose 24% from 53.6 lakh in FY2025. Nearly four in five exported vehicles were two-wheelers.",
    source: "SIAM, exports for FY2026.",
    visual: (
      <Bars
        unit="Lakh units"
        rows={[
          { label: "Two-wheelers", value: 51.8, display: "51.8", hl: true },
          { label: "Passenger vehicles", value: 9.0, display: "9.0" },
          { label: "Three-wheelers", value: 4.6, display: "4.6" },
        ]}
      />
    ),
  },
  {
    topic: "Electric cars",
    title: "One in four new cars sold in 2025 was electric",
    deck: "Electric cars sold worldwide each year, including plug-in hybrids.",
    takeaway: "Sales have grown by about 3.5 million cars every year since 2021. The IEA expects 23 million in 2026.",
    source: "International Energy Agency, Global EV Outlook 2026 and earlier editions. Rounded.",
    visual: (
      <Columns
        height={170}
        unit="Million cars"
        items={[
          { label: "2020", value: 3, display: "3" },
          { label: "2021", value: 6.5, display: "6.5" },
          { label: "2022", value: 10, display: "10" },
          { label: "2023", value: 14, display: "14" },
          { label: "2024", value: 17, display: "17" },
          { label: "2025", value: 20.5, display: "20+", hl: true },
        ]}
      />
    ),
  },
  {
    topic: "Batteries",
    title: "Battery packs cost 93% less than in 2010",
    deck: "Average price of a lithium-ion battery pack, in 2025 dollars.",
    takeaway: "Packs for electric cars averaged 99 dollars per kWh in 2025. Prices were lowest in China at 84 dollars.",
    source: "BloombergNEF, Lithium-Ion Battery Price Survey 2025.",
    visual: (
      <div className="flex flex-col gap-5">
        <Columns
          height={140}
          unit="US dollars per kilowatt-hour, all uses"
          items={[
            { label: "2010", value: 1474, display: "$1,474" },
            { label: "2024", value: 115, display: "$115" },
            { label: "2025", value: 108, display: "$108", hl: true },
          ]}
        />
        <Facts
          cols={3}
          items={[
            { value: "$99", label: "electric car packs, 2025" },
            { value: "$84", label: "average in China", hl: true },
            { value: "$70", label: "grid storage packs" },
          ]}
        />
      </div>
    ),
  },
  {
    topic: "India's EVs",
    title: "Nine in ten electric vehicles in India have two or three wheels",
    deck: "Electric vehicles registered in India in 2025, by type.",
    takeaway: "India registered 23.57 lakh electric vehicles in 2025. Cars and SUVs were 8% of them.",
    source: "Vahan dashboard, Ministry of Road Transport and Highways, calendar year 2025.",
    visual: (
      <Bars
        unit="Vehicles registered"
        rows={[
          { label: "Two-wheelers", value: 1342338, display: "13,42,338", hl: true },
          { label: "Three-wheelers", value: 801387, display: "8,01,387", hl: true },
          { label: "Cars and SUVs", value: 189473, display: "1,89,473" },
          { label: "Goods carriers", value: 11737, display: "11,737" },
          { label: "Buses", value: 4958, display: "4,958" },
        ]}
      />
    ),
  },
  {
    topic: "Efficiency",
    wide: true,
    title: "An electric car turns over 77% of its energy into motion",
    deck: "Share of the energy put into the car that reaches the wheels.",
    takeaway: "A petrol car loses most of its fuel energy as heat. An electric motor has far less to lose.",
    source: "US Department of Energy, fueleconomy.gov.",
    visual: (
      <div className="flex flex-col gap-5">
        <Legend items={[{ label: "Reaches the wheels", shade: "hl" }, { label: "Range for petrol cars", shade: "mid" }, { label: "Lost", shade: "pale" }]} />
        <div>
          <p className="font-plex text-[13px] text-navy mb-1.5">Electric car <b className="font-semibold">over 77%</b></p>
          <div className="flex h-7 rounded-[5px] overflow-hidden bg-[var(--pale)]"><span className="bg-[var(--hl)]" style={{ width: "77%" }} /></div>
        </div>
        <div>
          <p className="font-plex text-[13px] text-navy mb-1.5">Petrol car <b className="font-semibold">12% to 30%</b></p>
          <div className="flex h-7 rounded-[5px] overflow-hidden bg-[var(--pale)]">
            <span className="bg-[var(--hl)]" style={{ width: "12%" }} />
            <span className="bg-[var(--mid)]" style={{ width: "18%" }} />
          </div>
        </div>
      </div>
    ),
  },
  {
    topic: "Energy by weight",
    title: "A kilo of petrol holds 50 times the energy of a kilo of battery",
    deck: "Energy stored in one kilogram of each fuel.",
    takeaway: "This is why battery packs are heavy. An electric motor wastes far less energy, which narrows the gap on the road.",
    source: "US Department of Energy, Alternative Fuels Data Center; International Energy Agency.",
    visual: (
      <Bars
        unit="Kilowatt-hours per kilogram, approximate"
        rows={[
          { label: "Hydrogen", value: 33.3, display: "33.3" },
          { label: "CNG", value: 13.9, display: "13.9" },
          { label: "Petrol", value: 12.9, display: "12.9" },
          { label: "Diesel", value: 12.7, display: "12.7" },
          { label: "Lithium-ion cell", value: 0.25, display: "0.25", hl: true },
        ]}
      />
    ),
  },
  {
    topic: "Speed",
    title: "From Vande Bharat to the sound barrier",
    deck: "Fastest speeds on land, with India's fastest train for scale.",
    takeaway: "Vande Bharat trains carry passengers at up to 160 km/h. ThrustSSC is the only car to have broken the sound barrier.",
    source: "FIA; Guinness World Records; JR Central; SNCF; Indian Railways.",
    visual: (
      <Bars
        unit="Kilometres per hour"
        rows={[
          { label: "ThrustSSC", sub: "land speed record, 1997", value: 1228, display: "1,228" },
          { label: "SCMaglev", sub: "train record, 2015", value: 603, display: "603" },
          { label: "TGV", sub: "wheeled train record, 2007", value: 575, display: "575" },
          { label: "Shinkansen", sub: "service speed", value: 320, display: "320" },
          { label: "Vande Bharat", sub: "service speed", value: 160, display: "160", hl: true },
        ]}
      />
    ),
  },
  {
    topic: "Stopping",
    title: "At 113 km/h a car needs 96 metres to stop",
    deck: "Distance covered while the driver reacts and while the car brakes.",
    takeaway: "Speed goes up 3.5 times from the first row to the last. Stopping distance goes up 8 times.",
    source: "The Highway Code, UK Department for Transport. Typical car on a dry road.",
    visual: (
      <div>
        <Legend items={[{ label: "Thinking distance", shade: "soft" }, { label: "Braking distance", shade: "strong" }]} />
        <ul className="flex flex-col gap-2.5">
          {STOPPING.map((s) => (
            <li key={s.kmh} className="grid grid-cols-[72px_1fr_auto] items-center gap-3" title={`${s.kmh} km/h: ${s.think + s.brake} m`}>
              <p className="font-plex text-[13px] text-navy tabular-nums">{s.kmh} km/h</p>
              <div className="flex gap-[2px] h-3.5">
                <span className="rounded-l-[2px] bg-[var(--soft)]" style={{ width: `${(s.think / 96) * 100}%` }} />
                <span className="rounded-r-[4px] bg-[var(--strong)]" style={{ width: `${(s.brake / 96) * 100}%` }} />
              </div>
              <p className="font-plex text-[13px] font-semibold text-navy tabular-nums min-w-[44px] text-right">{s.think + s.brake} m</p>
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    topic: "Timeline",
    title: "From the first car to the Nexon EV",
    deck: "Dates that shaped the car in India.",
    takeaway: "The Maruti 800 arrived 97 years after the first car. India's first electric car followed 18 years later.",
    source: "Company histories: Mercedes-Benz, Ford, Hindustan Motors, Maruti Suzuki, Tata Motors, Mahindra Reva.",
    visual: (
      <Timeline
        items={[
          { when: "1886", title: "Karl Benz patents the first petrol car" },
          { when: "1908", title: "Ford starts building the Model T" },
          { when: "1957", title: "Hindustan Ambassador goes into production" },
          { when: "1983", title: "Maruti 800 is launched", hl: true },
          { when: "1998", title: "Tata Indica, the first car designed in India" },
          { when: "2001", title: "Reva, India's first electric car", hl: true },
          { when: "2008", title: "Tata Nano is unveiled" },
          { when: "2020", title: "Tata Nexon EV goes on sale" },
        ]}
      />
    ),
  },
  {
    topic: "Going to work",
    wide: true,
    title: "Of 100 Indians who travelled to work, 33 walked and 4 went by car",
    deck: "How workers reached their place of work in 2011. Each figure is 1 in 100. Leaves out farm work, household industry and workers with no travel.",
    takeaway: "For 57 of every 100, work was 5 km away or closer.",
    source: "Census of India 2011, table B-28, as published by Goel in Data in Brief, 2018. Shares worked out by SankhyaIQ.",
    visual: <Commute />,
  },
  {
    topic: "Charging",
    title: "A slow charger takes 7 hours. A fast one takes 29 minutes.",
    deck: "Time to fill a 40 kWh car battery from 20% to 80%. Each clock face is 12 hours.",
    takeaway: "Worked out at full steady power with nothing lost, so real cars take longer. Charging also slows down after 80%.",
    source: "Charger ratings from the Government of Tamil Nadu. Times worked out by SankhyaIQ: 24 units divided by the power in kW.",
    visual: <ChargeClocks />,
  },
  {
    topic: "Carbon",
    title: "One kilometre by plane makes 7 times the carbon of a train",
    deck: "Grams of carbon dioxide equivalent for one passenger over one kilometre. The area of each print is to scale. Cars and motorbikes carry one person.",
    takeaway: "With four people in the car, each share falls to 40 grams. These are British figures and Indian ones will differ.",
    source: "UK Government conversion factors 2026, via Our World in Data.",
    visual: <CarbonPrints />,
  },
  {
    topic: "Power plants",
    title: "56% of India's power capacity burns no fossil fuel",
    deck: "All power plants of India on 30 November 2026 by source, 569 GW in all.",
    takeaway: "Capacity is what plants could make at full power. Solar stops at night, so coal still makes most of the electricity.",
    source: "Ministry of New and Renewable Energy, Year End Review 2026.",
    visual: <PowerDial />,
  },
  {
    topic: "Roads",
    title: "Of every 100\u00a0km of road in India, 71\u00a0km are village roads",
    deck: "All 63.6 lakh km of Indian roads on 31 March 2020, shrunk to one trip of 100 km. This is the latest split by type.",
    takeaway: "National highways are 2 km of the 100 and carry 40% of the traffic.",
    source: "Ministry of Road Transport and Highways, Annual Report 2024-25, via PRS Legislative Research.",
    visual: <RoadTrip />,
  },
];
