"use client";
import { useState } from "react";
import { T } from "@/components/stage/themes";
import { Keys, Mid, Name, Small, fmt, r2 } from "@/components/stage/kit";
import { START, YIELD, crossover, emiOf, needed, run, type Home } from "@/lib/rent-buy";
import { Pick, Row, Slide, inr } from "./calculators";
import StoryPanel from "./StoryPanel";

const TH = T.sand, BUY = "#ea580c", RENT = "#2360d8";
const round = (n: number) => Math.round(n / 500) * 500;
export function RentOrBuy() {
  const [city, setCity] = useState("Mumbai"), [stay, setStay] = useState(10);
  const [h, setH] = useState<Home>({ ...START, rent: round((START.price * 3.5) / 1200) });
  const y = YIELD.find((c) => c[0] === city)![1];
  const set = (k: keyof Home) => (v: number) => setH((o) => ({ ...o, [k]: v, ...(k === "price" ? { rent: round((v * y) / 1200) } : {}) }));
  const pick = (c: string) => { setCity(c); setH((o) => ({ ...o, rent: round((o.price * YIELD.find((x) => x[0] === c)![1]) / 1200) })); };
  const r = run(h, 30), e = r[stay], d = e.buy - e.rent, x = crossover(h), need = needed(h, stay), emi = emiOf(h);
  const shown = r.slice(0, Math.max(stay, 5) + 1), top = Math.max(...shown.flatMap((p) => [p.buy, p.rent])) * 1.05, n = shown.length - 1;
  const path = (k: "buy" | "rent") => shown.map((p, i) => `${i ? "L" : "M"}${r2((i / n) * 600)},${r2(260 - (Math.max(0, p[k]) / top) * 250)}`).join("");
  return (
    <StoryPanel theme={TH} title="Rent or buy: who ends up with more money?" deck="Both people spend the same each month. Whoever pays less for housing invests the rest." source="City rents from the Magicbricks Rental Index, July to September 2026. Calculated by SankhyaIQ." note="Starting values are examples and not forecasts. Income tax, tax benefits and the rent deposit are left out. A 1% cost of selling is included. This is not financial advice.">
      <Row controls={<>
        <Pick th={TH} label="City, sets the starting rent" items={YIELD.map(([c]) => [c, c] as [string, string])} v={city} set={pick} />
        <Slide c={BUY} label="Price of the home" v={h.price} set={set("price")} min={2000000} max={50000000} step={500000} show={inr(h.price)} />
        <Slide c={BUY} label="Rent for a similar home" v={h.rent} set={set("rent")} min={5000} max={250000} step={500} show={`Rs ${fmt(h.rent)}`} />
        <Slide c={BUY} label="Years you will stay" v={stay} set={setStay} min={1} max={30} step={1} show={`${stay}`} />
        <Slide c={BUY} label="Rise in home prices a year" v={h.growth} set={set("growth")} min={0} max={12} step={0.5} show={`${fmt(h.growth, 1)}%`} />
        <Slide c={BUY} label="Return on money you invest" v={h.ret} set={set("ret")} min={4} max={14} step={0.5} show={`${fmt(h.ret, 1)}%`} />
        <Slide c={BUY} label="Home loan rate" v={h.rate} set={set("rate")} min={6} max={13} step={0.1} show={`${fmt(h.rate, 1)}%`} />
        <details className="border-t border-[#12263f33] pt-3"><summary className="font-plex text-[15px] font-semibold cursor-pointer">More settings</summary><div className="space-y-5 pt-4">
          <Slide c={BUY} label="Paid upfront" v={h.down} set={set("down")} min={10} max={90} step={5} show={`${h.down}%`} />
          <Slide c={BUY} label="Loan term" v={h.years} set={set("years")} min={5} max={30} step={1} show={`${h.years} years`} />
          <Slide c={BUY} label="Stamp duty, registration and fees" v={h.fees} set={set("fees")} min={0} max={15} step={0.5} show={`${fmt(h.fees, 1)}%`} />
          <Slide c={BUY} label="Upkeep and property tax a year" v={h.upkeep} set={set("upkeep")} min={0} max={3} step={0.05} show={`${fmt(h.upkeep, 2)}%`} />
          <Slide c={BUY} label="Rise in rent a year" v={h.rise} set={set("rise")} min={0} max={12} step={0.5} show={`${fmt(h.rise, 1)}%`} />
        </div></details>
      </>}>
        <Mid>{d >= 0 ? "Buying" : "Renting"} leaves you {inr(Math.abs(d))} ahead</Mid><Name className="mt-1">after {stay} {stay === 1 ? "year" : "years"}</Name>
        <Keys className="mt-5" items={[{ c: BUY, t: `Buyer, ${inr(Math.max(0, e.buy))}` }, { c: RENT, t: `Renter, ${inr(Math.max(0, e.rent))}` }]} />
        <svg viewBox="0 0 600 290" className="w-full h-auto mt-4" role="img" aria-label={`Wealth over ${n} years. Buyer ${inr(r[n].buy)}, renter ${inr(r[n].rent)}`}>
          {[0, 0.5, 1].map((t) => <path key={t} d={`M0 ${10 + t * 250}H600`} stroke="#12263f" strokeOpacity=".22" />)}
          <path d={path("rent")} fill="none" stroke={RENT} strokeWidth="6" strokeLinejoin="round" /><path d={path("buy")} fill="none" stroke={BUY} strokeWidth="6" strokeLinejoin="round" />
          {shown.map((p, i) => <rect key={i} x={r2((i / n) * 600 - 300 / n)} y="0" width={r2(600 / n)} height="265" fill="transparent" data-tip={`Year ${i}|Buyer ${inr(Math.max(0, p.buy))}|Renter ${inr(Math.max(0, p.rent))}`} />)}
        </svg>
        <div className="flex justify-between font-plex text-[13px]"><span>Today</span><span>Year {n}</span></div>
        <ul className="font-plex text-[15px] leading-6 mt-5 border-t border-[#12263f33] pt-4 space-y-2">
          <li>Home prices must rise <b>{fmt(need, 1)}% a year</b> for buying to match renting over {stay} {stay === 1 ? "year" : "years"}.</li>
          <li>{x ? <>At your settings buying is ahead for good from <b>year {x}</b>.</> : <>At your settings buying does not move ahead for good within <b>30 years</b>.</>}</li>
          <li>The EMI is <b>Rs {fmt(Math.round(emi))}</b> a month against rent of <b>Rs {fmt(h.rent)}</b>.</li>
        </ul>
        <Small className="mt-3">Buyer means the value of the home less the loan, plus anything invested.</Small>
      </Row>
    </StoryPanel>
  );
}
