// Regular wage and salaried workers, PLFS 2025, monthly earnings at five points of the distribution.
// India Labour Observatory, Table 7.8, computed from MoSPI unit level records.
export const POINTS = [10, 25, 50, 75, 90] as const;
export type Area = "all" | "rural" | "urban";
export type Who = "all" | "men" | "women";
export const PAY: Record<Area, Record<Who, number[]>> = {
  all: { men: [9000, 12000, 16500, 28000, 50000], women: [4000, 7000, 10000, 20000, 45000], all: [7000, 10000, 15000, 25800, 48000] },
  rural: { men: [8000, 10000, 15000, 20600, 38000], women: [3000, 5928, 8750, 13500, 32000], all: [6000, 9000, 13500, 20000, 36000] },
  urban: { men: [10000, 13000, 19000, 35000, 58000], women: [5000, 8000, 12200, 27000, 50000], all: [8000, 12000, 18000, 32000, 55000] },
};
// Share of the group that earns less. Between two known points it is interpolated. Outside them only the band is known.
export function rank(pay: number, q: number[]): { pct: number; edge: "low" | "high" | null } {
  if (pay < q[0]) return { pct: 10, edge: "low" };
  if (pay >= q[4]) return { pct: 90, edge: "high" };
  const i = q.findIndex((v, k) => pay >= v && pay < q[k + 1]);
  return { pct: POINTS[i] + (POINTS[i + 1] - POINTS[i]) * (Math.log(pay / q[i]) / Math.log(q[i + 1] / q[i])), edge: null };
}
// Individual returns filed in FY 2025-26, by yearly income.
export const FILERS: { upTo: number; label: string; share: number }[] = [
  { upTo: 5e5, label: "Up to Rs 5 lakh", share: 33.6 },
  { upTo: 1e6, label: "Rs 5 to 10 lakh", share: 46.7 },
  { upTo: 5e6, label: "Rs 10 to 50 lakh", share: 18.3 },
  { upTo: Infinity, label: "Above Rs 50 lakh", share: 1.4 },
];
