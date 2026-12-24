import data from "@/data/monsoon-2026.json";
import geo from "@/data/imd-subdivisions.json";
import type { PanelTheme } from "./Panel";

export const STORM: PanelTheme = { ground: "#15135c", ink: "#ffffff", soft: "#cdd0f7", mark: ["#ffb238", "#8adcf0", "#e8263c", "#3da5ff"] };
export const MARIGOLD: PanelTheme = { ground: "#ffb51f", ink: "#1a1550", soft: "#43300a", mark: ["#15135c", "#e8263c", "#1438c8", "#ffffff"] };
export const LAGOON: PanelTheme = { ground: "#7fe0d3", ink: "#0d2f45", soft: "#174a55", mark: ["#15135c", "#e8263c", "#1438c8", "#ffffff"] };
export const PETAL: PanelTheme = { ground: "#ffd3df", ink: "#3a0f3f", soft: "#64345f", mark: ["#1438c8", "#e8263c", "#ff7a2f", "#15135c"] };

// Diverging scale. Breaks at 20 match the IMD line between normal, deficient and excess.
export const STEPS = [
  { min: -Infinity, fill: "#e8263c", text: "#ffffff", label: "40% or more below" },
  { min: -39, fill: "#ff7a2f", text: "#15135c", label: "30 to 39% below" },
  { min: -29, fill: "#ffb238", text: "#15135c", label: "20 to 29% below" },
  { min: -19, fill: "#ffe39a", text: "#15135c", label: "10 to 19% below" },
  { min: -9, fill: "#f8f4e8", text: "#15135c", label: "Within 9%" },
  { min: 10, fill: "#8adcf0", text: "#15135c", label: "10 to 19% above" },
  { min: 20, fill: "#3da5ff", text: "#15135c", label: "20% or more above" },
];
export const stepOf = (v: number) => [...STEPS].reverse().find((s) => v >= s.min)!;

const NAMES: Record<string, string> = {
  "NMMT": "Nagaland, Manipur, Mizoram and Tripura",
  "SHWB & SIKKIM": "Sub Himalayan West Bengal and Sikkim",
  "TAMILNADU & PUDUCHERRY & KARAIKAL": "Tamil Nadu, Puducherry and Karaikal",
  "RAYALSEEMA": "Rayalaseema",
  "JAMMU & KASHMIR AND LADAKH": "Jammu, Kashmir and Ladakh",
  "DELHI AND HARYANA AND CHANDIGARH": "Delhi, Haryana and Chandigarh",
  "NORTHERN INTERIOR KARNATAKA": "North Interior Karnataka",
  "SOUTHERN INTERIOR KARNATAKA": "South Interior Karnataka",
  "GUJARAT REGION": "Gujarat region",
};
const tidy = (s: string) =>
  NAMES[s] ??
  s
    .split(" ")
    .map((w) => (w === "&" || w === "AND" ? "and" : w.charAt(0) + w.slice(1).toLowerCase()))
    .join(" ");

export type Category = "Deficient" | "Normal" | "Excess";
export interface Sub {
  id: string;
  name: string;
  region: string;
  v: number;
  category: Category;
  d: string;
  c: number[];
  // 1 is the driest of the 36.
  rank: number;
}

export const subs: Sub[] = data.subdivisions
  .map((s, i) => {
    const g = geo.shapes.find((x) => x.name === s.name)!;
    return { id: `sub-${i}`, name: tidy(s.name), region: g.region, v: s.departure_pct, category: s.category as Category, d: g.d, c: g.c, rank: 0 };
  })
  .sort((a, b) => a.v - b.v)
  .map((s, i) => ({ ...s, rank: i + 1 }));

export const MAP_W = geo.width;
export const MAP_H = geo.height;
export const countOf = (c: Category) => subs.filter((s) => s.category === c).length;
export const signed = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${Math.abs(n)}` : "0");
export const inWords = (v: number) => (v === 0 ? "at normal" : `${Math.abs(v)}% ${v < 0 ? "below" : "above"} normal`);
