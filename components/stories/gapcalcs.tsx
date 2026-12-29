"use client";
import { useState } from "react";
import power from "@/data/power-bills.json";
import { T } from "@/components/stage/themes";
import { Mid, Name, PERSON, Small, fmt, r2 } from "@/components/stage/kit";
import { FILERS, PAY, rank, type Area, type Who } from "@/lib/pay";
import { Pick, Row, Slide } from "./calculators";
import StoryPanel from "./StoryPanel";

export function SalaryRank() {
  const [pay, setPay] = useState(30000), [who, setWho] = useState<Who>("all"), [area, setArea] = useState<Area>("all");
  const { pct, edge } = rank(pay, PAY[area][who]), n = Math.round(pct), yr = pay * 12;
  const g = { all: "salaried people", men: "salaried men", women: "salaried women" }[who], where = { all: "India", rural: "India's villages", urban: "India's towns and cities" }[area];
  const f = FILERS.findIndex((x) => yr <= x.upTo), above = FILERS.slice(f + 1).reduce((a, x) => a + x.share, 0);
  return (
    <StoryPanel theme={T.lilac} title="Where does your salary rank?" deck="Set your monthly pay. Then pick whom to compare with." source="Periodic Labour Force Survey 2025, MoSPI, computed from unit records by the India Labour Observatory. Tax returns from the e-Filing Portal, through ITR Stats. Calculated by SankhyaIQ." note="The survey table gives five points of the scale. Ranks between them are estimated. Nothing you enter leaves your device.">
      <Row controls={<>
        <Slide c="#2360d8" label="Pay in a month" v={pay} set={setPay} min={2000} max={200000} step={1000} show={`Rs ${fmt(pay)}`} />
        <Pick th={T.lilac} label="Compare with" items={[["all", "Everyone"], ["men", "Men"], ["women", "Women"]]} v={who} set={setWho} />
        <Pick th={T.lilac} label="Where" items={[["all", "All India"], ["urban", "Towns and cities"], ["rural", "Villages"]]} v={area} set={setArea} />
      </>}>
        <Mid>{edge === "high" ? "You are in the top 10%" : edge === "low" ? "You are in the lowest 10%" : `You earn more than ${n} in 100`}</Mid>
        <Name className="mt-1">among {g} in {where}</Name>
        <svg viewBox="0 0 575 160" className="w-full h-auto mt-6" role="img" aria-label={`${n} of 100 figures earn less`}>{Array.from({ length: 100 }, (_, i) => <path key={i} d={PERSON} transform={`translate(${(i % 25) * 23} ${Math.floor(i / 25) * 40})`} fill={edge === "low" ? (i < 10 ? "#ea580c" : "#c9d3df") : edge === "high" ? (i < 90 ? "#2360d8" : "#ea580c") : i < n ? "#2360d8" : i === n ? "#ea580c" : "#c9d3df"} />)}</svg>
        <Small className="mt-3">{edge ? "Red marks your group." : "Blue earns less than you. Orange is you."}</Small>
        <p className="font-plex text-[15px] leading-6 mt-5 border-t border-[#12263f33] pt-4">At Rs {fmt(yr / 1e5, 1)} lakh a year you fall in the <b>{FILERS[f].label}</b> group of people who file tax returns. {above > 0 ? `${fmt(above, 1)}% of filers are in higher groups.` : "This is the top group."}</p>
      </Row>
    </StoryPanel>
  );
}

const B = power.b as Record<string, number[]>, X = [100, 200, 400, 1000];
export function billFor(state: string, u: number) {
  const b = B[state], rate = b.map((v, i) => v / X[i]);
  if (u <= 100) return rate[0] * u;
  const i = X.findIndex((v, k) => u >= v && u <= X[k + 1]);
  return (rate[i] + ((u - X[i]) / (X[i + 1] - X[i])) * (rate[i + 1] - rate[i])) * u;
}
export function PowerBill() {
  const names = Object.keys(B).sort();
  const [s, setS] = useState("Maharashtra"), [u, setU] = useState(200), [h, setH] = useState(8), [k, setK] = useState(0.8);
  const ac = h * 30 * k, base = billFor(s, u), all = billFor(s, u + ac), m = Math.max(all, 1);
  return (
    <StoryPanel theme={T.sky} title="What does the AC add to your bill?" deck="Pick your state and your usual units without the AC. Then add the hours you run it." source="Central Electricity Authority rates as on 31 March 2026, compiled by WealthMetric. Calculated by SankhyaIQ." note="An estimate before subsidy, free units and fuel surcharge. Published estimates for a 1.5 ton five star AC run from about 0.4 to 1.05 units an hour. New tariff orders since April 2026 can change the result.">
      <Row controls={<>
        <div><label htmlFor="pb-state" className="font-plex text-[15px] font-semibold block mb-2">State</label><select id="pb-state" value={s} onChange={(e) => setS(e.target.value)} className="w-full font-plex text-[16px] rounded-[6px] px-3 py-3 bg-white text-[#12263f] border border-[#12263f66]">{names.map((n) => <option key={n}>{n}</option>)}</select></div>
        <Slide c="#2360d8" label="Units without the AC" v={u} set={setU} min={100} max={400} step={10} show={`${u}`} />
        <Slide c="#2360d8" label="AC hours in a day" v={h} set={setH} min={0} max={14} step={1} show={`${h}`} />
        <Slide c="#2360d8" label="AC units in an hour" v={k} set={setK} min={0.4} max={1.4} step={0.1} show={fmt(k, 1)} />
      </>}>
        <Mid>The AC adds Rs {fmt(Math.round(all - base))} a month</Mid><Name className="mt-1">Rs {fmt((all - base) / Math.max(ac, 1), 2)} for each extra unit</Name>
        <div className="flex h-24 mt-6" role="img" aria-label={`Bill without AC Rs ${Math.round(base)}, with AC Rs ${Math.round(all)}`}><div className="h-full" style={{ width: `${r2((base / m) * 100)}%`, background: "#2360d8" }} /><div className="h-full rounded-r-full" style={{ width: `${r2(((all - base) / m) * 100)}%`, background: "#ea580c" }} /></div>
        <div className="flex flex-wrap justify-between gap-4 mt-4"><div><span className="font-playfair text-[30px] leading-none">Rs {fmt(Math.round(base))}</span><Small>{u} units without the AC</Small></div><div className="text-right"><span className="font-playfair text-[30px] leading-none">Rs {fmt(Math.round(all))}</span><Small>{fmt(Math.round(u + ac))} units with it</Small></div></div>
      </Row>
    </StoryPanel>
  );
}
