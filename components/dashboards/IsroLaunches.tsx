import data from "@/data/isro-launches.json";
import Panel from "@/components/stage/Panel";
import { T } from "@/components/stage/themes";
import { Big, Grid, Keys, MONTH, Mid, Name, Numbers, Small, fmt, r2 } from "@/components/stage/kit";

type Outcome = "success" | "partial" | "failure";
const COL: Record<Outcome, string> = { success: "#2360d8", partial: "#ea580c", failure: "#f8b48a" };
const WORD: Record<Outcome, string> = { success: "Success", partial: "Partial success", failure: "Failure" };
const VEH = ["SLV", "ASLV", "SSLV", "PSLV", "GSLV", "LVM3"] as const;
const ABOUT: Record<string, string> = { SLV: "the first Indian rocket", ASLV: "the stretched SLV", SSLV: "the small satellite rocket", PSLV: "the workhorse", GSLV: "for high orbits", LVM3: "the heaviest lifter" };
const L = data.launches
  .map((l) => ({ ...l, vehicle: l.vehicle === "GSLV Mk III/LVM3" ? "LVM3" : l.vehicle, outcome: l.outcome as Outcome, year: +l.date.slice(0, 4), unsure: l.note.startsWith("UNCERTAIN") }))
  .sort((a, b) => a.date.localeCompare(b.date));
const day = (d: string) => `${+d.slice(8)} ${MONTH[+d.slice(5, 7) - 1]} ${d.slice(0, 4)}`;
const tip = (l: (typeof L)[number]) => `${l.vehicle}|${l.mission}|${day(l.date)}|${WORD[l.outcome]}`;
const count = (o: Outcome, set = L) => set.filter((l) => l.outcome === o).length;
const SRC = "Wikipedia launch lists for each vehicle, checked against ISRO pages where available.";
const ROCKET = "M8 0c4.5 4 6 9 6 14v10l4 6v6h-5l-1.5 4h-7L3 36h-5v-6l4-6V14C2 9 3.5 4 8 0Z";

export default function IsroLaunches() {
  const total = L.length, ok = count("success");
  const latest = L[total - 1];
  // The fan: launches leave the curve of the Earth in order, left to right. Longer trails mean a bigger rocket.
  const CX = 500, CY = 560, R0 = 190;
  const ring = (v: string) => 240 + VEH.indexOf(v as (typeof VEH)[number]) * 52;
  const pos = (a: number, r: number) => [r2(CX - Math.cos(a) * r), r2(CY - Math.sin(a) * r)];
  const angle = (i: number) => (Math.PI * (4 + (i / (total - 1)) * 172)) / 180;
  const decades = [[1979, 1989], [1990, 1999], [2000, 2009], [2010, 2019], [2020, 2026]].map(([a, b]) => ({ a, b, set: L.filter((l) => l.year >= a && l.year <= b) }));
  const dmax = Math.max(...decades.map((d) => d.set.length));
  const yearMarks = [1979, 1994, 2005, 2012, 2017, 2023].map((y) => ({ y, i: L.findIndex((l) => l.year >= y) }));
  return (
    <Grid>
      <Panel
        className="lg:col-span-12"
        headClass="max-w-[30ch]"
        theme={T.space}
        title={`${total} launches since 1979. ${ok} reached their goal`}
        deck="Every orbital launch attempt leaves the Earth in order, from left to right. The bigger the rocket, the longer the trail. Hover or tap a star for the mission."
        source={SRC}
        note={`Dates are UTC and can differ from the Indian date by one day. ${L.filter((l) => l.unsure).map((l) => `The date of ${l.mission.split(" / ")[0]} is uncertain by one day.`).join(" ")}`}
      >
        <Keys items={(["success", "partial", "failure"] as Outcome[]).map((o) => ({ c: COL[o], t: `${WORD[o]} ${count(o)}` }))} />
        <p className="sm:hidden font-plex text-[15px] mt-4">Swipe sideways to follow the years.</p>
        <div className="overflow-x-auto clip-ok -mx-5 px-5 sm:mx-0 sm:px-0">
          <svg viewBox="-20 20 1040 542" className="w-full min-w-[720px] h-auto mt-4" role="img" aria-label={`Fan of ${total} launches: ${ok} successes, ${count("partial")} partial, ${count("failure")} failures`}>
            {Array.from({ length: 70 }, (_, i) => <circle key={i} cx={(i * 137) % 1040 - 20} cy={20 + ((i * 89) % 300)} r={0.8 + (i % 3) * 0.4} fill="#ffffff" opacity={0.35} />)}
            {VEH.map((v) => <path key={v} d={`M${pos(Math.PI * 0.02, ring(v)).join(" ")}A${ring(v)} ${ring(v)} 0 0 1 ${pos(Math.PI * 0.98, ring(v)).join(" ")}`} fill="none" stroke="#ffffff" strokeOpacity={0.13} />)}
            {L.map((l, i) => {
              const a = angle(i), [x0, y0] = pos(a, R0), [x1, y1] = pos(a, ring(l.vehicle));
              return (
                <g key={i} data-tip={tip(l)} className="cursor-pointer hover:opacity-70">
                  <path d={`M${x0} ${y0}L${x1} ${y1}`} stroke="transparent" strokeWidth={9} />
                  <path d={`M${x0} ${y0}L${x1} ${y1}`} stroke={COL[l.outcome]} strokeWidth={l.outcome === "success" ? 1.8 : 2.6} strokeOpacity={0.75} strokeDasharray={l.outcome === "success" ? undefined : "5 4"} />
                  <circle cx={x1} cy={y1} r={l.outcome === "success" ? 4.6 : 6} fill={COL[l.outcome]} />
                </g>
              );
            })}
            <circle cx={CX} cy={CY} r={R0 - 4} fill="#2360d8" />
            <path d={`M${CX - 120} ${CY - 142}q40-26 84-16t70 4q10 18-22 28t-44 24q-20 12-52 2t-52-18Z`} fill="#0b8f63" />
            {yearMarks.map(({ y, i }) => { const [tx, ty] = pos(angle(i), R0 - 22); return <text key={y} x={tx} y={ty + 4} textAnchor="middle" fontSize={14} fontWeight={600} fill="#ffffff">{y}</text>; })}
            {VEH.map((v) => { const [tx, ty] = pos(Math.PI * 0.5, ring(v)); return <text key={v} x={tx} y={ty - 6} textAnchor="middle" fontSize={13} fill="#ffffff" stroke="#12263f" strokeWidth={4} paintOrder="stroke">{v}</text>; })}
          </svg>
        </div>
      </Panel>

      <Panel
        className="lg:col-span-7"
        theme={T.coral}
        title={`PSLV has flown ${L.filter((l) => l.vehicle === "PSLV").length} times, more than all the others together`}
        headClass="max-w-[28ch]"
        deck="One rocket for each launch, in the order they flew."
        source={SRC}
      >
        <div className="space-y-5">
          {["PSLV", "GSLV", "LVM3", "SLV", "ASLV", "SSLV"].map((v) => {
            const set = L.filter((l) => l.vehicle === v);
            return (
              <div key={v} className="grid grid-cols-[84px_minmax(0,1fr)] sm:grid-cols-[130px_minmax(0,1fr)] gap-3 items-center">
                <div><p className="font-playfair text-[28px] leading-[28px]">{v}</p><Small>{ABOUT[v]}</Small></div>
                <div className="flex flex-wrap gap-x-[5px] gap-y-1">
                  {set.map((l, i) => <svg key={i} viewBox="-3 -1 22 42" className="h-[30px] w-auto" data-tip={tip(l)} aria-hidden><path d={ROCKET} fill={l.outcome === "success" ? "#12263f" : l.outcome === "partial" ? "#ea580c" : "#ffffff"} /></svg>)}
                </div>
              </div>
            );
          })}
        </div>
        <Keys className="mt-6" items={[{ c: "#12263f", t: "Success" }, { c: "#ea580c", t: "Partial" }, { c: "#ffffff", t: "Failure" }]} />
      </Panel>

      <Panel
        className="lg:col-span-5"
        theme={T.lilac}
        title="The 2010s were the busiest years"
        deck="Launch attempts in each decade. White marks partial successes and failures."
        source={SRC}
        note="The 1970s hold one launch, so they are joined with the 1980s."
      >
        <div className="flex items-end gap-3 h-[290px]">
          {decades.map((d) => {
            const good = count("success", d.set);
            return (
              <div key={d.a} className="flex-1 min-w-0" data-tip={`${d.set.length} launches|${d.a} to ${d.b}|${good} successes`}>
                <p className="font-playfair text-[32px] leading-[36px] text-center">{d.set.length}</p>
                <div className="rounded-t-full overflow-hidden flex flex-col" style={{ height: (d.set.length / dmax) * 220 }}>
                  <span className="bg-white" style={{ height: `${((d.set.length - good) / d.set.length) * 100}%` }} />
                  <span className="flex-1 bg-[#9dbbf2]" />
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex gap-3 mt-2">{decades.map((d) => <Small key={d.a} className="flex-1 text-center">{d.a}<br />to {String(d.b).slice(2)}</Small>)}</div>
        <div className="flex gap-8 mt-6"><div><Mid>{fmt((ok / total) * 100, 0)}%</Mid><Name>full success rate</Name></div></div>
      </Panel>

      <Panel className="lg:col-span-12" headClass="max-w-[40ch]" theme={T.marigold} title={`Latest launch in this list: ${latest.mission}`} deck={`${latest.vehicle} flew on ${day(latest.date)}. ${WORD[latest.outcome]}.`} source={SRC} note="The list was last checked on 28 December 2026.">
        <div className="flex flex-wrap items-end gap-x-12 gap-y-5">
          <div><Big c="#f8b48a">{L.filter((l) => l.year === latest.year).length}</Big><Name className="mt-2">launches in {latest.year} so far</Name></div>
          <div className="flex-1 min-w-[260px]">
            <div className="flex items-end gap-[3px] h-[110px]">
              {Array.from({ length: latest.year - 1979 + 1 }, (_, i) => 1979 + i).map((y) => { const k = L.filter((l) => l.year === y).length; return <span key={y} className="flex-1 rounded-t-[3px]" style={{ height: `${Math.max(2, k * 12.5)}%`, background: y === latest.year ? "#f8b48a" : "#12263f" }} data-tip={`${k}|Launches in ${y}`} />; })}
            </div>
            <div className="flex justify-between font-plex text-[13px] mt-1.5"><span>1979</span><span>Launches each year</span><span>{latest.year}</span></div>
          </div>
        </div>
      </Panel>

      <div className="lg:col-span-12 pt-4">
        <Numbers title={`All ${total} launches`} note="Newest first. Orbital launch attempts only." columns={["Date (UTC)", "Vehicle", "Mission", "Outcome"]} rows={[...L].reverse().map((l) => [day(l.date), l.vehicle, l.unsure ? `${l.mission} (date uncertain by one day)` : l.mission, WORD[l.outcome]])} />
      </div>
    </Grid>
  );
}
