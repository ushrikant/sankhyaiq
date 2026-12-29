import inflation from "@/data/inflation.json";
import jobs from "@/data/jobs-pulse.json";
import dpi from "@/data/dpi.json";
import ev from "@/data/ev-registrations.json";
import telecom from "@/data/telecom.json";
import isro from "@/data/isro-launches.json";
import repo from "@/data/repo-rate.json";
import people from "@/data/india-china-population.json";
import wild from "@/data/wildlife-counts.json";
import ranks from "@/data/world-rankings.json";
import eclipse from "@/data/eclipse-2027.json";
import monsoon from "@/data/monsoon-2026.json";
import posters from "@/lib/posters.json";
import { FUEL, FUEL_DATE, SCHEMES, SCHEMES_FOR } from "@/lib/prices";
import { METAL_DUTY, METAL_GST, type Rates } from "@/lib/live";

// The figures behind the reader's own board, taken from the same files as the dashboards. Runs on the server,
// so the browser gets only what the tiles need.
const series = (id: string) => dpi.series.find((s) => s.id === id)!.points as [string, number][];
const evSum = (y: "2025" | "2026") => { const d = ev.data[y] as Record<string, number[]>, n = Object.values(ev.data["2026"])[0].length - 1; return { n, v: Object.values(d).reduce((a, m) => a + m.slice(0, n).reduce((p, q) => p + q, 0), 0) }; };

export function boardFacts(rates: Rates) {
  const j = jobs.months, t = telecom.months, u = series("upi-volume"), last = isro.launches.reduce((a, b) => (b.date > a.date ? b : a)), year = last.date.slice(0, 4);
  return {
    rates, tax: (1 + METAL_DUTY) * (1 + METAL_GST),
    fuel: FUEL, fuelDate: FUEL_DATE, schemes: SCHEMES, schemesFor: SCHEMES_FOR,
    inflation: inflation.monthly.slice(-13).map((m) => [m.m, m.headline] as [string, number]),
    jobs: j.slice(-13).map((m) => [m.m, m.ur] as [string, number]),
    upi: u.slice(-13),
    repo: { rate: repo.current.rate, next: repo.nextDecision.date, steps: repo.changes.slice(-8).map((c) => c.rate) },
    ev: { now: evSum("2026"), then: evSum("2025").v },
    phones: { m: t[t.length - 1].m, total: t[t.length - 1].total, ops: telecom.operators.items.map((o) => [o.name, o.subs] as [string, number]).slice(0, 4) },
    isro: { total: isro.launches.length, year, n: isro.launches.filter((l) => l.date.startsWith(year)).length, mission: last.mission, date: last.date },
    people: people.projected.India.slice(0, 2) as [number, number][],
    tigers: wild.species.find((s) => s.name === "Tiger")!,
    wild: wild.species.map((s) => [s.name, s.count, s.year] as [string, number, string]),
    ranks: ranks.map((r) => [r.m, r.rank, r.of, r.year] as [string, number, number, number]),
    eclipse: eclipse.map((e) => ({ city: e.city, obsc: e.obsc, mag: e.mag, max: e.max })),
    monsoon: { pct: monsoon.season.pct, mm: monsoon.season.mm, lpa: monsoon.season.lpa_mm },
    posters: Object.entries(posters).flatMap(([s, l]) => l.map((p) => [s, p.slug, p.title] as [string, string, string])),
  };
}
export type Facts = ReturnType<typeof boardFacts>;
