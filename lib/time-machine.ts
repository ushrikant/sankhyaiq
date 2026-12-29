import metals from "@/data/gold-silver-rbi.json";
import dollar from "@/data/rupee-dollar.json";
import prices from "@/data/price-index-india.json";

// Yearly averages from 1985. Metals are for the financial year. The dollar and prices are for the calendar year in which it starts.
export type AssetId = "gold" | "silver" | "dollar" | "prices";
const M = metals as [string, number, number][];
const USD = new Map(dollar as [number, number][]), CPI = new Map([[1985, 100]] as [number, number][]);
(prices.rates as [number, number][]).forEach(([y, r]) => CPI.set(y, CPI.get(y - 1)! * (1 + r / 100)));

export const FY = M.map((r) => r[0]);
export const YEARS = FY.map((f) => +f.slice(0, 4));
export const LAST = FY.length - 1;
export const SERIES: Record<AssetId, number[]> = { gold: M.map((r) => r[1]), silver: M.map((r) => r[2]), dollar: YEARS.map((y) => USD.get(y)!), prices: YEARS.map((y) => CPI.get(y)!) };
export const ASSETS: { id: AssetId; name: string; c: string }[] = [
  { id: "gold", name: "Gold", c: "#ea580c" },
  { id: "silver", name: "Silver", c: "#2360d8" },
  { id: "dollar", name: "US dollars", c: "#0b8f63" },
  { id: "prices", name: "Rising prices", c: "#12263f" },
];
export const grown = (id: AssetId, buy: number, sell: number) => SERIES[id][sell] / SERIES[id][buy];
// Yearly growth rate between two years, in per cent.
export const yearly = (id: AssetId, buy: number, sell: number) => (sell > buy ? (Math.pow(grown(id, buy, sell), 1 / (sell - buy)) - 1) * 100 : 0);
// Every pair of a buying year and a later selling year, at least `hold` years apart.
export function pairs(id: AssetId, hold = 1, real = false) {
  let all = 0, lost = 0;
  for (let b = 0; b <= LAST; b++) for (let s = b + hold; s <= LAST; s++) { all++; if (grown(id, b, s) < (real ? grown("prices", b, s) : 1)) lost++; }
  return { all, lost };
}
