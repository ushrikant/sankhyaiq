import states from "@/data/states.json";
import power from "@/data/power-bills.json";
import { fmt } from "@/components/charts/theme";

// Measures for the state comparison dashboard. All of them read the same data files as the stories,
// so one update to a file changes both.
export type S = (typeof states)[number];
export const STATES: S[] = [...states].sort((a, b) => a.name.localeCompare(b.name));
export const byName = new Map(STATES.map((s) => [s.name, s]));
const BILL = power.b300 as Record<string, number>;
const SHORT: Record<string, string> = { "Dadra and Nagar Haveli and Daman and Diu": "Dadra, Daman and Diu", "Andaman and Nicobar Islands": "Andaman and Nicobar" };
export const short = (n: string) => SHORT[n] ?? n;

export const crore = (v: number) => (v >= 1e7 ? `${fmt(v / 1e7, 1)} crore` : `${fmt(v / 1e5, 1)} lakh`);
const lakhRs = (v: number) => (v === 0 ? "0" : v >= 1e5 ? `Rs ${fmt(v / 1e5, 1)} lakh` : `Rs ${fmt(v / 1000)},000`);

const TG = "Technical Group on Population Projections, Government of India (July 2020), figures for 1 March 2026";
const NSDP = "Reserve Bank of India and National Statistics Office, income per person at current prices, 2024-25";
const CEA = "Central Electricity Authority rates as on 31 March 2026, compiled by WealthMetric";
const AREA = "Census and state records for area";
export const MAPNOTE = "Map merged from Census 2011 district boundaries by DataMeet (CC BY). Edges are simplified.";

export type MeasureId = "income" | "people" | "dens" | "grow" | "area" | "bill" | "days";
export type Measure = {
  id: MeasureId;
  name: string;
  axis: string;
  get: (s: S) => number | null;
  show: (v: number) => string; // Full figure
  tick: (v: number) => string; // Short figure for axes and legends
  log: boolean; // Spread out on a multiplying scale
  head: (hi: S, lo: S) => string;
  deck: string;
  src: string;
  parts?: MeasureId[]; // Measures this one is worked out from
  low: string;
  high: string;
};

const days = (s: S) => (s.income ? BILL[s.name] / (s.income / 365) : null);
export const MEASURES: Measure[] = [
  { id: "income", name: "Income per person", axis: "Income per person, a year", get: (s) => s.income, show: (v) => `Rs ${fmt(v)}`, tick: lakhRs, log: false, head: (a, b) => `Income per person is highest in ${short(a.name)} and lowest in ${short(b.name)}`, deck: "Average income per person in 2024-25, in rupees a year.", src: NSDP, low: "Lower income", high: "Higher income" },
  { id: "bill", name: "Power bill", axis: "Bill for 300 units, a month", get: (s) => BILL[s.name] ?? null, show: (v) => `Rs ${fmt(v)}`, tick: (v) => `Rs ${fmt(v)}`, log: false, head: (a, b) => `The same 300 units cost the most in ${short(a.name)} and the least in ${short(b.name)}`, deck: "Monthly bill for a home that uses 300 units, before any subsidy.", src: CEA, low: "Lower bill", high: "Higher bill" },
  { id: "days", name: "Days of income for that bill", axis: "Days of income to pay it", get: days, show: (v) => `${fmt(v, 1)} days`, tick: (v) => `${fmt(v, v < 2 ? 1 : 0)} days`, log: true, head: (a, b) => `That power bill takes ${fmt(days(a)!, 1)} days of income in ${short(a.name)} and ${fmt(days(b)!, 1)} in ${short(b.name)}`, deck: "Days of one person's average income needed to pay for 300 units in a month. Worked out by SankhyaIQ.", src: `${CEA}. ${NSDP}`, parts: ["bill", "income"], low: "Fewer days", high: "More days" },
  { id: "people", name: "People", axis: "People", get: (s) => s.pop, show: crore, tick: (v) => (v >= 1e7 ? `${fmt(v / 1e7)} crore` : `${fmt(v / 1e5)} lakh`), log: true, head: (a, b) => `${short(a.name)} has the most people. ${short(b.name)} has the fewest`, deck: "The government's projection for 1 March 2026.", src: TG, low: "Fewer people", high: "More people" },
  { id: "dens", name: "People per sq km", axis: "People per sq km", get: (s) => s.pop / s.area, show: (v) => `${fmt(v)} per sq km`, tick: (v) => fmt(v), log: true, head: (a, b) => `${short(a.name)} is the most crowded. ${short(b.name)} has the most room`, deck: "People for each square kilometre in 2026. Worked out by SankhyaIQ.", src: `${TG}. ${AREA}`, parts: ["people", "area"], low: "More room", high: "More crowded" },
  { id: "grow", name: "Growth since 2011", axis: "Population growth since 2011", get: (s) => (s.pop / s.pop11 - 1) * 100, show: (v) => `${fmt(v, 1)}%`, tick: (v) => `${fmt(v)}%`, log: true, head: (a, b) => `${short(a.name)} has grown the most since 2011. ${short(b.name)} has grown the least`, deck: "Change in population from the 2011 census to the projection for 2026.", src: TG, parts: ["people"], low: "Slower growth", high: "Faster growth" },
  { id: "area", name: "Size", axis: "Area in sq km", get: (s) => s.area, show: (v) => `${fmt(v)} sq km`, tick: (v) => (v >= 1e5 ? `${fmt(v / 1e5, 1)} lakh` : fmt(v)), log: true, head: (a, b) => `${short(a.name)} is the largest. ${short(b.name)} is the smallest`, deck: "Area in square kilometres.", src: AREA, low: "Smaller", high: "Larger" },
];
export const measure = (id: string) => MEASURES.find((m) => m.id === id) ?? MEASURES[0];

// Highest first. States without a figure are left out.
export const ranked = (m: Measure, list: S[] = STATES) => list.filter((s) => m.get(s) !== null).sort((a, b) => m.get(b)! - m.get(a)!);
export const place = (m: Measure, s: S, list: S[] = STATES) => { const v = m.get(s); return v === null ? null : list.filter((x) => (m.get(x) ?? -Infinity) > v).length + 1; };

// Five groups of about equal size, fixed for all 36, so hiding some states never repaints the rest.
export const breaks = (m: Measure) => { const v = ranked(m).map((s) => m.get(s)!).reverse(); return [1, 2, 3, 4].map((i) => v[Math.round((i * v.length) / 5)]); };
export const group = (v: number, b: number[]) => b.filter((x) => v >= x).length;

// How closely two measures rank the states in the same order. 1 is the same order and -1 is the reverse.
export function together(a: Measure, b: Measure, list: S[]) {
  const both = list.filter((s) => a.get(s) !== null && b.get(s) !== null), n = both.length;
  const rank = (m: Measure) => both.map((s) => { const v = m.get(s)!; const above = both.filter((x) => m.get(x)! > v).length, same = both.filter((x) => m.get(x)! === v).length; return above + (same + 1) / 2; });
  const x = rank(a), y = rank(b), mean = (n + 1) / 2;
  const cov = x.reduce((t, v, i) => t + (v - mean) * (y[i] - mean), 0), sx = Math.sqrt(x.reduce((t, v) => t + (v - mean) ** 2, 0)), sy = Math.sqrt(y.reduce((t, v) => t + (v - mean) ** 2, 0));
  return n > 2 ? cov / (sx * sy) : 0;
}

// The reader's own ranking. Each wish runs from -3 (prefer low) to 3 (prefer high). A state scores 100 on a measure
// when it beats every other state in the list, and 0 when it beats none. The total is the weighted average.
export type Wishes = Partial<Record<MeasureId, number>>;
export function score(w: Wishes, list: S[]) {
  const on = MEASURES.filter((m) => w[m.id]);
  const full = list.filter((s) => on.every((m) => m.get(s) !== null));
  const sum = on.reduce((t, m) => t + Math.abs(w[m.id]!), 0);
  const rows = full.map((s) => {
    const total = on.reduce((t, m) => {
      const v = m.get(s)!, up = w[m.id]! > 0;
      const beaten = full.filter((x) => (up ? m.get(x)! < v : m.get(x)! > v)).length, tied = full.filter((x) => m.get(x)! === v).length - 1;
      return t + Math.abs(w[m.id]!) * ((beaten + tied / 2) / Math.max(1, full.length - 1)) * 100;
    }, 0);
    return { s, score: sum ? total / sum : 0 };
  });
  return { rows: rows.sort((a, b) => b.score - a.score || a.s.name.localeCompare(b.s.name)), left: list.filter((s) => !full.includes(s)) };
}
