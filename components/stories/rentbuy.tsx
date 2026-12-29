import { T } from "@/components/stage/themes";
import { Keys, Mid, Name, Small, fmt, r2 } from "@/components/stage/kit";
import { START, YIELD, needed, run } from "@/lib/rent-buy";
import { OpenTable } from "./searched";
import StoryPanel from "./StoryPanel";

const MB = "Magicbricks Rental Index, July to September 2026, as reported by India Education Diary.";
const rentFor = (y: number) => (START.price * y) / 1200;

// Each floor is one year of rent. The tower is as tall as the price of the home.
export function RentTowers() {
  const C = ["#ea580c", "#f8b48a", "#2360d8", "#9dbbf2", "#0b8f63", "#12263f"], F = 11;
  return (
    <StoryPanel theme={T.sky} title="A Mumbai flat costs 29 years of its own rent. In Chennai it is 23" deck="Each floor is one year of rent. The tower stops when the rent adds up to the price of the home." source={MB} note="Worked out as 100 divided by the gross rental yield. Yields are city averages based on listings. A single building can be far from the average.">
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-x-3 sm:gap-x-6 gap-y-8 items-end">
        {YIELD.map(([c, y], i) => { const n = 100 / y, full = Math.floor(n), H = 34 * F; return (
          <div key={c} data-tip={`${fmt(n, 1)} years of rent|${c}|Rent is ${fmt(y, 1)}% of the price a year`}>
            <svg viewBox={`0 0 100 ${H}`} className="w-full h-auto" role="img" aria-label={`${c}: ${fmt(n, 1)} years of rent`}>
              {Array.from({ length: full }, (_, k) => <g key={k} transform={`translate(0 ${H - (k + 1) * F})`}><rect x="14" width="72" height={F - 1.5} fill={C[i]} />{[22, 38, 54, 70].map((x) => <rect key={x} x={x} y="2.4" width="8" height="4.6" fill={(k * 3 + x) % 5 ? "#ffffff" : "#a63c05"} opacity=".9" />)}</g>)}
              <rect x="14" y={r2(H - full * F - (n - full) * F)} width="72" height={r2((n - full) * F)} fill={C[i]} opacity=".55" />
            </svg>
            <Mid className="mt-3">{fmt(n, 0)} years</Mid><Name>{c}</Name>
          </div>
        ); })}
      </div>
    </StoryPanel>
  );
}

// Who is ahead after ten years, for each pair of rent level and price growth.
export function WhoWins() {
  const Y = [2.5, 3, 3.5, 4, 4.5, 5], G = [8, 7, 6, 5, 4, 3], stay = 10;
  const cell = (y: number, g: number) => { const e = run({ ...START, rent: rentFor(y), growth: g }, stay)[stay]; return e.buy - e.rent; };
  return (
    <StoryPanel theme={T.storm} title="Two numbers decide it: your rent and how fast home prices rise" deck="Who has more money after 10 years on a home of Rs 1 crore. Amounts show the lead in lakh rupees." source="Calculated by SankhyaIQ with the starting values listed on this page." note="Home loan at 8.5% for 20 years, 20% paid upfront and 8% earned on money invested. Income tax is left out.">
      <Keys className="mb-6" items={[{ c: "#ea580c", t: "Buyer ahead" }, { c: "#2360d8", t: "Renter ahead" }]} />
      <div className="overflow-x-auto"><table className="w-full min-w-[300px] border-separate border-spacing-[3px] sm:border-spacing-[6px] font-plex">
        <caption className="text-left text-[14px] pb-2">Across: yearly rent as % of the home price. Down: rise in home prices a year.</caption>
        <thead><tr><td />{Y.map((y) => <th key={y} scope="col" className="text-[14px] font-semibold pb-1">{fmt(y, 1)}%</th>)}</tr></thead>
        <tbody>{G.map((g) => <tr key={g}><th scope="row" className="text-[14px] font-semibold pr-1 sm:pr-3 text-right w-[36px]">{g}%</th>{Y.map((y) => { const d = cell(y, g), b = d >= 0; return <td key={y} className="h-[50px] sm:h-[74px] text-center rounded-[6px] font-playfair text-[18px] sm:text-[30px] text-[#e8edf3]" style={{ background: b ? "#ea580c" : "#2360d8" }} data-tip={`${b ? "Buyer" : "Renter"} ahead by Rs ${fmt(Math.abs(d) / 1e5, 1)} lakh|Rent ${fmt(y, 1)}% of price|Prices up ${g}% a year`}>{fmt(Math.abs(d) / 1e5, 0)}<span className="sr-only"> lakh, {b ? "buyer" : "renter"} ahead</span></td>; })}</tr>)}</tbody>
      </table></div>
      <Small className="mt-4" c="#4c5a6e">RBI&apos;s index of home prices in 18 cities rose 5.5% in the year to September 2026 and 2.2% in the year before.</Small>
    </StoryPanel>
  );
}
export const CityBreakEven = () => <OpenTable caption="Home of Rs 1 crore: rent, price in years of rent and the price growth buying needs" columns={["City", "Rent a month, Rs", "Years of rent", "Growth needed, 10 years", "Growth needed, 20 years"]} rows={YIELD.map(([c, y]) => { const h = { ...START, rent: rentFor(y) }; return [c, Math.round(h.rent / 100) * 100, fmt(100 / y, 1), `${fmt(needed(h, 10), 1)}%`, `${fmt(needed(h, 20), 1)}%`]; })} />;
