import data from "@/data/repo-rate.json";
import inflation from "@/data/inflation.json";
import Panel from "@/components/stage/Panel";
import { T } from "@/components/stage/themes";
import { At, Big, Grid, Keys, MON, MONTH, Mid, Name, Numbers, Plot, Small, fmt, scale } from "@/components/stage/kit";

const C = data.changes, K = data.meetings;
const day = (d: string) => `${+d.slice(8)} ${MONTH[+d.slice(5, 7) - 1]} ${d.slice(0, 4)}`;
const mon = (d: string) => `${MON[+d.slice(5, 7) - 1]} ${d.slice(2, 4)}`;
const t = (d: string) => new Date(`${d}T00:00:00Z`).getTime();
const pct = (v: number) => `${fmt(v, 2)}%`;
const move = (b: number) => (b === 0 ? "Held" : `${b < 0 ? "Cut" : "Raised"} by ${fmt(Math.abs(b) / 100, 2)} points`);
const CUT = "#0b8f63", HIKE = "#ea580c";
const SRC = "BankBazaar, Finnovate, Bricksnwall, indiainflation.com and Global Rates. Dates up to 2025 were checked across these sites. The December 2026 change is from the RBI resolution.";
const ASOF = `Figures are as checked on ${day(data.updated)}. Decisions after that date are not included.`;

export default function RepoRate() {
  const last = C[C.length - 1];
  const start = "2015-01-01";
  const x = scale(t(start), t(data.updated), 0, 100), y = scale(3, 8.4, 100, 0);
  const steps = [{ date: start, rate: data.startRate.rate, bps: 0 }, ...C].map((c, i, a) => ({ ...c, x0: x(t(c.date)), x1: i < a.length - 1 ? x(t(a[i + 1].date)) : 100 }));
  const cuts = C.filter((c) => c.bps < 0), hikes = C.filter((c) => c.bps > 0);
  const low = C.reduce((a, b) => (b.rate < a.rate ? b : a));
  const cpi = inflation.latest;
  const gap = data.current.rate - cpi.headline;
  const run = K.slice(K.map((m) => m.bps > 0).lastIndexOf(false) + 1).length, held = K.slice(K.map((m) => m.bps !== 0).lastIndexOf(true) + 1).length;
  const streak = run ? `Raised at ${run === 1 ? "the last meeting" : `the last ${run} meetings`}` : held ? `Held at the last ${held} meetings` : "Cut at the last meeting";
  const knob = (b: number) => (b < 0 ? "#ea580c" : b > 0 ? "#f8b48a" : "#ffffff");
  return (
    <Grid>
      <Panel
        className="lg:col-span-12"
        headClass="max-w-[32ch]"
        theme={T.sand}
        title={`Down to ${pct(low.rate)}, up to 6.50% and now at ${pct(last.rate)}`}
        deck={`The repo rate since 2015, drawn as a staircase. Each step is a change. The rate stood at ${pct(data.startRate.rate)} before January 2015.`}
        source={SRC}
        note={`${ASOF} The scale starts at 3%.`}
      >
        <Keys className="mb-5" items={[{ c: CUT, t: `${cuts.length} cuts` }, { c: HIKE, t: `${hikes.length} hikes` }]} />
        <Plot className="h-[320px] sm:h-[460px] mb-8" label={`Repo rate from ${pct(data.startRate.rate)} in 2015 to ${pct(last.rate)}`}>
          {steps.map((s) => (
            <At key={s.date} x={s.x0} y={y(s.rate)} className="bottom-0" style={{ width: `${Math.min(100 - s.x0, s.x1 - s.x0 + 0.12)}%` }} tip={`${pct(s.rate)}|${s.bps ? day(s.date) : "Before January 2015"}|${s.bps ? move(s.bps) : "Starting rate"}`}>
              <span className="absolute inset-0 bg-[#12263f]" />
              <span className="absolute inset-x-0 top-0 h-[12px]" style={{ background: s.bps < 0 ? CUT : s.bps > 0 ? HIKE : "#4c5a6e" }} />
            </At>
          ))}
          {([[steps[0], "left-1"], [steps.find((s) => s.date === low.date)!, ""], [steps.find((s) => s.date === "2023-02-08")!, ""]] as [typeof steps[number], string][]).map(([s]) => (
            <At key={`l${s.date}`} x={s.x0} y={y(s.rate)} className={`-translate-y-[44px] ${s.bps ? "pl-1 sm:pl-3" : ""} font-playfair text-[21px] sm:text-[36px] leading-[36px] pointer-events-none`}>{pct(s.rate)}</At>
          ))}
          <At x={100} y={y(last.rate)} className="-translate-x-full -translate-y-[36px] sm:-translate-y-[44px] font-playfair text-[17px] sm:text-[36px] leading-[36px] pointer-events-none">{pct(last.rate)}</At>
          {[2015, 2017, 2019, 2021, 2023, 2025].map((yr, i) => <At key={yr} x={x(t(`${yr}-01-01`))} y={100} className={`${i ? "-translate-x-1/2" : ""} pt-2 font-plex text-[13px]`}>{yr}</At>)}
        </Plot>
      </Panel>

      <Panel
        className="lg:col-span-7"
        theme={T.cobalt}
        title={streak}
        headClass="max-w-[28ch]"
        deck="One lever for each rate meeting. A lever pushed down means a cut. A level one means no change. One pushed up means a rise."
        source="indiainflation.com, Bricksnwall and RBI."
        note={ASOF}
      >
        <div className="grid grid-cols-5 gap-x-3 gap-y-7">
          {K.map((m) => (
            <div key={m.date} className="text-center" data-tip={`${pct(m.rate)}|${day(m.date)}|${move(m.bps)}`}>
              <svg viewBox="0 0 80 74" className="w-full h-auto" aria-hidden>
                <rect x="6" y="10" width="68" height="54" rx="27" fill="#12263f" />
                <g transform={`rotate(${(-m.bps / 25) * (Math.abs(m.bps) > 25 ? 20 : 26)} 40 37)`}><rect x="16" y="33" width="48" height="8" rx="4" fill={knob(m.bps)} /><circle cx="60" cy="37" r="10" fill={knob(m.bps)} /></g>
              </svg>
              <p className="font-playfair text-[22px] leading-[24px]">{pct(m.rate)}</p>
              <Small>{mon(m.date)}</Small>
            </div>
          ))}
        </div>
        <Keys className="mt-6" items={[{ c: "#ea580c", t: "Cut" }, { c: "#ffffff", t: "Held" }, { c: "#f8b48a", t: "Raised" }]} />
      </Panel>

      <Panel
        className="lg:col-span-5"
        theme={T.petal}
        title={gap >= 0 ? `Only ${fmt(gap, 2)} points above inflation` : `The rate is ${fmt(-gap, 2)} points below inflation`}
        deck={`The repo rate against headline inflation in ${MONTH[+cpi.month.slice(5) - 1]} ${cpi.month.slice(0, 4)}.`}
        source={`${SRC} Inflation from MoSPI.`}
        note={ASOF}
      >
        <div className="relative flex items-end gap-4 h-[270px]">
          {([[data.current.rate, "Repo rate", "#2360d8"], [cpi.headline, "Inflation", "#a63c05"]] as [number, string, string][]).map(([v, l, c]) => (
            <div key={l} className="flex-1 rounded-t-[8px] text-white p-4" style={{ height: `${(v / Math.max(data.current.rate, cpi.headline)) * 96}%`, background: c }} data-tip={`${pct(v)}|${l}`}><Mid>{pct(v)}</Mid><Name className="mt-1">{l}</Name></div>
          ))}
        </div>
        <div className="mt-6"><Big className="!text-[72px] !leading-[64px]">{fmt(Math.abs(gap), 2)}</Big><Name className="mt-2">{gap >= 0 ? "points left after inflation" : "points short of inflation"}</Name></div>
      </Panel>

      <div className="lg:col-span-12 pt-4">
        <Numbers title="Every change since 2015" note="Meetings that held the rate are not listed." columns={["Date", "Change", "New rate"]} rows={[...C].reverse().map((c) => [day(c.date), move(c.bps), pct(c.rate)])} />
        <Numbers title="Meetings in 2025 and 2026" note="The stance is shown only where a page confirmed it." columns={["Meeting", "Decision", "Rate", "Stance"]} rows={[...K].reverse().map((m) => [day(m.date), move(m.bps), pct(m.rate), m.stance ?? "Not verified"])} />
      </div>
    </Grid>
  );
}
