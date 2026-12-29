import raw from "@/data/returns-1990.json";
import prices from "@/data/price-index-india.json";

// What money put into eight Indian assets from 1990 earned, before and after inflation.
export const START = 1990;
export const YEARS: number[] = Array.from({ length: raw.years[1] - raw.years[0] + 1 }, (_, i) => raw.years[0] + i);
export const LAST = YEARS.length;

export type Id = "sensex" | "nifty" | "gold" | "pf" | "ppf" | "bonds" | "fd" | "lic";
export type Asset = { id: Id; name: string; short: string; c: string; dash?: string; group: "Shares" | "Gold" | "Fixed return" };
// Blue for shares, orange for gold and steps of green for everything that pays a set rate.
export const ASSETS: Asset[] = [
  { id: "sensex", name: "BSE Sensex 30", short: "Sensex", c: "#2360d8", group: "Shares" },
  { id: "nifty", name: "Nifty 50", short: "Nifty", c: "#5f8ee6", dash: "7 5", group: "Shares" },
  { id: "gold", name: "Gold", short: "Gold", c: "#ea580c", group: "Gold" },
  { id: "pf", name: "Provident fund (EPF)", short: "PF", c: "#07583d", group: "Fixed return" },
  { id: "ppf", name: "PPF", short: "PPF", c: "#0b8f63", group: "Fixed return" },
  { id: "bonds", name: "Government bonds", short: "Bonds", c: "#0b8f63", dash: "7 5", group: "Fixed return" },
  { id: "fd", name: "SBI fixed deposit", short: "FD", c: "#47ad8a", group: "Fixed return" },
  { id: "lic", name: "LIC Endowment plan", short: "LIC", c: "#47ad8a", dash: "2 6", group: "Fixed return" },
];
export const asset = (id: Id) => ASSETS.find((a) => a.id === id)!;

const rate = new Map(prices.rates.map(([y, r]) => [y, r]));
export const INFLATION: number[] = YEARS.map((y) => rate.get(y)!);

const change = (v: number[]) => v.slice(1).map((x, i) => (x / v[i] - 1) * 100);
// Return in each year, per cent. Entry 0 is 1991.
export const YEARLY: Record<Id, number[]> = {
  sensex: change(raw.levels.sensex), nifty: change(raw.levels.nifty), gold: change(raw.levels.gold),
  pf: raw.rates.pf, ppf: raw.rates.ppf, bonds: raw.rates.bonds, fd: raw.rates.fd, lic: raw.rates.lic,
};
export const afterInflation = (r: number, i: number) => ((1 + r / 100) / (1 + INFLATION[i] / 100) - 1) * 100;

const grow = (v: number[]) => v.reduce<number[]>((a, r) => [...a, a[a.length - 1] * (1 + r / 100)], [1]);
// What one rupee from the end of 1990 had become by the end of each year. Entry 0 is 1990.
export const PRICES = grow(INFLATION);
export const GROWTH = Object.fromEntries(ASSETS.map((a) => [a.id, grow(YEARLY[a.id])])) as Record<Id, number[]>;
export const times = (id: Id, from: number, to: number) => GROWTH[id][to] / GROWTH[id][from];
export const dearer = (from: number, to: number) => PRICES[to] / PRICES[from];
export const perYear = (x: number, years: number) => (Math.pow(x, 1 / years) - 1) * 100;

export const BASIS = raw.basis as Record<Id, string>;
export const RETURNS_CHECKED = raw.checked;
