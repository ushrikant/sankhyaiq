// Rent or buy. Both people spend the same each month. Whoever spends less on housing invests the difference.
export type Home = { price: number; rent: number; down: number; fees: number; rate: number; years: number; upkeep: number; growth: number; rise: number; ret: number };
export const START: Home = { price: 1e7, rent: 29200, down: 20, fees: 7, rate: 8.5, years: 20, upkeep: 0.75, growth: 5.5, rise: 5, ret: 8 };
export const SELL = 1; // Cost of selling, % of the sale price
// Magicbricks Rental Index, July to September 2026. Yearly rent as % of home price.
export const YIELD: [string, number][] = [["Mumbai", 3.5], ["Bengaluru", 3.6], ["Hyderabad", 4], ["Kolkata", 4], ["Chennai", 4.3], ["Ahmedabad", 4.3]];

export const emiOf = (h: Home) => { const p = h.price * (1 - h.down / 100), i = h.rate / 1200, n = h.years * 12, k = Math.pow(1 + i, n); return (p * i * k) / (k - 1); };
// Wealth of each at the end of every year. Yearly rates are turned into monthly ones by compounding.
export function run(h: Home, horizon = 30) {
  const m = (y: number) => Math.pow(1 + y / 100, 1 / 12) - 1, inv = m(h.ret), up = m(h.growth), e = emiOf(h);
  let loan = h.price * (1 - h.down / 100), value = h.price, rent = h.rent, own = (h.price * h.upkeep) / 1200, buyer = 0, renter = h.price * (h.down + h.fees) / 100;
  const out = [{ year: 0, buy: value * (1 - SELL / 100) - loan, rent: renter }];
  for (let k = 1; k <= horizon * 12; k++) {
    const owner = (k <= h.years * 12 ? e : 0) + own, gap = owner - rent;
    buyer = buyer * (1 + inv) + Math.max(0, -gap); renter = renter * (1 + inv) + Math.max(0, gap);
    loan = k <= h.years * 12 ? Math.max(0, loan * (1 + h.rate / 1200) - e) : 0; value *= 1 + up;
    if (k % 12 === 0) { rent *= 1 + h.rise / 100; own *= 1 + h.rise / 100; out.push({ year: k / 12, buy: value * (1 - SELL / 100) - loan + buyer, rent: renter }); }
  }
  return out;
}
// First year from which buying stays ahead to the end of the horizon. null if it never does.
export function crossover(h: Home, horizon = 30) {
  const r = run(h, horizon); let y: number | null = null;
  for (let i = r.length - 1; i > 0 && r[i].buy >= r[i].rent; i--) y = r[i].year;
  return y;
}
// Yearly rise in home prices at which buying and renting end level after the given years.
export function needed(h: Home, stay: number) {
  let lo = -10, hi = 30;
  for (let i = 0; i < 40; i++) { const g = (lo + hi) / 2, e = run({ ...h, growth: g }, stay)[stay]; if (e.buy >= e.rent) hi = g; else lo = g; }
  return (lo + hi) / 2;
}
