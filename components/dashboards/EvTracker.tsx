import raw from "@/data/ev-registrations.json";
import Panel from "@/components/stage/Panel";
import { T } from "@/components/stage/themes";
import { Field, Grid, Keys, MON, MONTH, Mid, Name, Numbers, Small, fmt } from "@/components/stage/kit";

// Complete months in 2026. October was only partly counted at the time of checking.
const FULL = 9;
const GROUPS: { name: string; c: string; match: (c: string) => boolean }[] = [
  { name: "Two wheelers", c: "#2360d8", match: (c) => c.startsWith("TWO WHEELER") },
  { name: "Three wheelers", c: "#ea580c", match: (c) => c.startsWith("THREE WHEELER") },
  { name: "Cars and light vehicles", c: "#12263f", match: (c) => ["LIGHT MOTOR VEHICLE", "LIGHT PASSENGER VEHICLE", "FOUR WHEELER (INVALID CARRIAGE)"].includes(c) },
  { name: "Goods vehicles", c: "#0b8f63", match: (c) => ["LIGHT GOODS VEHICLE", "MEDIUM GOODS VEHICLE", "HEAVY GOODS VEHICLE"].includes(c) },
  { name: "Buses", c: "#9dbbf2", match: (c) => ["HEAVY PASSENGER VEHICLE", "MEDIUM PASSENGER VEHICLE"].includes(c) },
];
const data = raw.data as Record<string, Record<string, number[]>>;
function monthly(year: string, group?: string): number[] {
  const out = Array(year === "2025" ? 12 : 10).fill(0) as number[];
  for (const [cat, vals] of Object.entries(data[year])) {
    const name = GROUPS.find((g) => g.match(cat))?.name ?? "Other";
    if (group && name !== group) continue;
    vals.forEach((v, i) => (out[i] += v));
  }
  return out;
}
const sum = (a: number[], n = a.length) => a.slice(0, n).reduce((x, y) => x + y, 0);
const lakh = (v: number) => `${fmt(v / 100000, 2)} lakh`;
const SRC = "Vahan dashboard, Ministry of Road Transport and Highways.";
const WHEEL = "M10 0a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 3.200a6.800 6.800 0 1 1 0 13.600 6.800 6.800 0 0 1 0-13.600Zm0 4.300a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5Z";

function Battery({ i, a, b, max }: { i: number; a: number; b?: number; max: number }) {
  const h = (v: number) => (v / max) * 100;
  const up = b ? (b / a - 1) * 100 : 0;
  return (
    <div data-tip={b ? `${lakh(b)}|${MONTH[i]} 2026|${lakh(a)} in 2025` : `${lakh(a)}|${MONTH[i]} 2025|2026 is not complete`}>
      <div className="mx-auto w-[38%] h-[9px] rounded-t-[4px] bg-[#12263f]" />
      <div className="relative h-[190px] lg:h-[300px] rounded-[10px] border-[4px] border-[#12263f] overflow-hidden bg-white/35">
        <div className="absolute inset-x-0 bottom-0 bg-white" style={{ height: `${h(a)}%` }} />
        {b && <div className="absolute inset-x-0 bottom-0 bg-[#0b8f63]" style={{ height: `${h(b)}%` }} />}
        <div className="absolute inset-x-0 border-t-[3px] border-dashed border-[#12263f]" style={{ bottom: `${h(a)}%` }} />
        {b && <svg viewBox="0 0 24 36" className="absolute left-1/2 -translate-x-1/2 bottom-4 w-6" aria-hidden><path d="M14 0 1 21h9L8 36l15-22h-9Z" fill="#ea580c" /></svg>}
      </div>
      <p className="font-playfair text-center text-[24px] leading-[28px] mt-1.5">{b ? `+${fmt(up, 0)}%` : <span className="text-[18px]">2025</span>}</p>
      <Name className="text-center">{MON[i]}</Name>
    </div>
  );
}

export default function EvTracker() {
  const a = monthly("2025"), b = monthly("2026");
  const t25 = sum(a, FULL), t26 = sum(b, FULL);
  const max = Math.max(...a, ...b.slice(0, FULL)) * 1.06;
  const G = GROUPS.map((g) => ({ ...g, v26: sum(monthly("2026", g.name), FULL), v25: sum(monthly("2025", g.name), FULL) }));
  const raw100 = G.map((g) => (g.v26 / t26) * 100);
  const w = raw100.map(Math.floor);
  raw100.map((v, i) => ({ i, r: v % 1 })).sort((x, y) => y.r - x.r).slice(0, 100 - w.reduce((x, y) => x + y, 0)).forEach((o) => (w[o.i] += 1));
  const wheels = G.flatMap((g, i) => Array(w[i]).fill(i) as number[]);
  const grow = [...G].sort((x, y) => y.v26 / y.v25 - x.v26 / x.v25);
  const best = b.slice(0, FULL).reduce((m, v, i) => (v / a[i] > b[m] / a[m] ? i : m), 0);
  return (
    <Grid>
      <Panel
        className="lg:col-span-12"
        headClass="max-w-[34ch]"
        theme={T.sky}
        title={`Every month of 2026 charged past 2025. ${MONTH[best]} was up ${fmt((b[best] / a[best] - 1) * 100, 0)}%`}
        deck="Electric vehicles registered each month. Green is 2026. The dashed line marks the same month of 2025."
        source={SRC}
        note="All electric vehicle types in all states shown by the portal. Fuel types counted are ELECTRIC(BOV) and PURE EV. October 2026 is left out because the month was not complete when checked."
      >
        <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-12 gap-x-3 gap-y-7">
          {a.map((v, i) => <Battery key={i} i={i} a={v} b={i < FULL ? b[i] : undefined} max={max} />)}
        </div>
      </Panel>

      <Panel
        className="lg:col-span-7"
        theme={T.marigold}
        title={`${w[0] + w[1]} of every 100 new EVs have two or three wheels`}
        deck="Each wheel is one vehicle in a hundred. Registrations from January to September 2026."
        source={SRC}
        note="Groups are built from Vahan vehicle categories. Buses are too few to fill a wheel."
      >
        <Field n={100} cols={20} d={WHEEL} gw={20} gh={20} pad={1.2} className="w-full h-auto hidden sm:block" label={G.map((g, i) => `${g.name} ${w[i]}`).join(", ")} fill={(i) => G[wheels[i]].c} tip={(i) => `${w[wheels[i]]} in 100|${G[wheels[i]].name}|${fmt(G[wheels[i]].v26)} registered`} />
        <Field n={100} cols={10} d={WHEEL} gw={20} gh={20} pad={1.2} className="w-full h-auto sm:hidden" label="100 wheels by vehicle type" fill={(i) => G[wheels[i]].c} />
        <Keys className="mt-6" items={G.filter((_, i) => w[i] > 0).map((g) => ({ c: g.c, t: <>{g.name} <b className="font-semibold">{w[G.indexOf(g)]}</b></> }))} />
      </Panel>

      <Panel
        className="lg:col-span-5"
        theme={T.forest}
        title={`${fmt(t26 / 100000, 1)} lakh in nine months`}
        deck={`Up ${fmt((t26 / t25 - 1) * 100, 0)}% on the same months of 2025, when ${lakh(t25)} were registered.`}
        source={SRC}
      >
        <div className="flex items-end gap-6 h-[230px]">
          {([[t25, "2025", "#0b8f63"], [t26, "2026", "#8fd0b7"]] as [number, string, string][]).map(([v, l, c]) => (
            <div key={l} className="flex-1">
              <Mid className="!text-[34px]">{fmt(v / 100000, 1)}</Mid>
              <div className="rounded-t-[10px] mt-2" style={{ height: (v / t26) * 165, background: c }} />
              <Name className="mt-2">{l}, to September</Name>
            </div>
          ))}
        </div>
      </Panel>

      <Panel
        className="lg:col-span-12"
        headClass="max-w-[34ch]"
        theme={T.lilac}
        title={`${grow[0].name} are growing fastest, up ${fmt((grow[0].v26 / grow[0].v25 - 1) * 100, 0)}%`}
        deck="Registrations from January to September. The pale circle is 2025 and the ring around it is what 2026 added. Circle area follows the number within each type."
        source={SRC}
        note="Circles are drawn to scale inside each type, not across types. The number under each name gives the size."
      >
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {grow.map((g) => {
            const k = g.v26 / g.v25;
            const r25 = k >= 1 ? 48 / Math.sqrt(k) : 48, r26 = k >= 1 ? 48 : 48 * Math.sqrt(k);
            return (
              <div key={g.name} data-tip={`${fmt(g.v26)}|${g.name}, 2026|${fmt(g.v25)} in 2025`}>
                <svg viewBox="0 0 100 100" className="w-full max-w-[180px] h-auto" aria-hidden><circle cx="50" cy="50" r={r26} fill="#2360d8" />{k >= 1 ? <circle cx="50" cy="50" r={r25} fill="#ffffff" /> : <circle cx="50" cy="50" r={r25} fill="none" stroke="#ffffff" strokeWidth={3} />}<text x="50" y={r25 < 36 && k >= 1 ? 56 : 58} textAnchor="middle" fontSize={r25 < 36 && k >= 1 ? 19 : 24} fill={k >= 1 ? "#12263f" : "#ffffff"} style={{ fontFamily: "var(--font-playfair)" }}>{k >= 1 ? "+" : "−"}{fmt(Math.abs(k - 1) * 100, 0)}%</text></svg>
                <Name className="mt-2">{g.name}</Name>
                <Small>{fmt(g.v26)} in 2026</Small>
              </div>
            );
          })}
        </div>
      </Panel>

      <div className="lg:col-span-12 pt-4">
        <Numbers
          note="Registrations in each month. Figures can be revised as late entries come in."
          columns={["Month", "2025", "2026", "Two wheelers, 2026", "Three wheelers, 2026", "Cars and light, 2026"]}
          rows={MON.map((m, i) => [`${m}${i === 9 ? " (2026 to 5 Oct)" : ""}`, a[i], b[i] ?? "", ...GROUPS.slice(0, 3).map((g) => monthly("2026", g.name)[i] ?? "")])}
        />
      </div>
    </Grid>
  );
}
