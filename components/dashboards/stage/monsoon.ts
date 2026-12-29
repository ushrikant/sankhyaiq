import data from "@/data/monsoon-2026.json";
import geo from "@/data/imd-subdivisions.json";
import { T } from "@/components/stage/themes";

export const STORM = T.storm;
export const MARIGOLD = T.marigold;
export const LAGOON = T.lagoon;
export const PETAL = T.petal;

// Diverging scale. Breaks at 20 match the IMD line between normal, deficient and excess.
export const STEPS = [
  { min: -Infinity, fill: "#ea580c", text: "#ffffff", label: "40% or more below" },
  { min: -39, fill: "#f8b48a", text: "#12263f", label: "30 to 39% below" },
  { min: -29, fill: "#a63c05", text: "#12263f", label: "20 to 29% below" },
  { min: -19, fill: "#2360d8", text: "#12263f", label: "10 to 19% below" },
  { min: -9, fill: "#c9d3df", text: "#12263f", label: "Within 9%" },
  { min: 10, fill: "#9dbbf2", text: "#12263f", label: "10 to 19% above" },
  { min: 20, fill: "#153f96", text: "#12263f", label: "20% or more above" },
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
