import data from "@/data/monsoon-2026.json";
import { fmt } from "@/components/charts/theme";
import Panel from "@/components/stage/Panel";
import MonsoonMap from "./stage/MonsoonMap";
import { LAGOON, MAP_H, MAP_W, MARIGOLD, PETAL, STORM, countOf, signed, stepOf, subs } from "./stage/monsoon";

const SEASON_YEAR = 2026;
const years = [...data.history, { year: SEASON_YEAR, pct: data.season.pct }];
const regions = [...data.regions].sort((a, b) => a.pct - b.pct);
const MONTH_NAMES: Record<string, string> = { Jun: "June", Jul: "July", Aug: "August", Sep: "September" };
const DROP = "M10 0C10 0 2 9.6 2 15a8 8 0 0 0 16 0C18 9.6 10 0 10 0Z";

// A glass rain gauge. The water stands at the month's share of its own average.
function Gauge({ m, pct, mm, lpa }: { m: string; pct: number; mm: number | null; lpa: number | null }) {
  const top = 34;
  const base = 252;
  const y = (v: number) => base - (v / 112) * (base - top);
  return (
    <div>
      <svg viewBox="0 0 100 262" className="w-full h-auto" role="img" aria-label={`${MONTH_NAMES[m]}: ${pct}% of the average`}>
        <path d="M6 6 H94 L76 34 V252 a8 8 0 0 1 -8 8 H32 a8 8 0 0 1 -8 -8 V34 Z" fill="#ffffff" fillOpacity={0.55} />
        <g className="rain-fill">
          <path d={`M24 ${y(pct)} H76 V252 a8 8 0 0 1 -8 8 H32 a8 8 0 0 1 -8 -8 Z`} fill="#2360d8" />
          <ellipse cx="50" cy={y(pct)} rx="26" ry="3.5" fill="#9dbbf2" />
        </g>
        {[25, 50, 75].map((t) => (
          <line key={t} x1="24" x2="34" y1={y(t)} y2={y(t)} stroke={t < pct ? "#ffffff" : "#12263f"} strokeWidth="1.4" />
        ))}
        <path d="M6 6 H94 L76 34 V252 a8 8 0 0 1 -8 8 H32 a8 8 0 0 1 -8 -8 V34 Z" fill="none" stroke="#12263f" strokeWidth="2.2" strokeLinejoin="round" />
        <line x1="0" x2="100" y1={y(100)} y2={y(100)} stroke="#ea580c" strokeWidth="2.4" strokeDasharray="5 3" />
      </svg>
      <p className="font-playfair text-[38px] leading-[38px] sm:text-[48px] sm:leading-[46px] mt-3 text-center">{pct}%</p>
      <p className="font-plex text-[15px] leading-5 font-semibold text-center mt-1">
        <span className="sm:hidden">{m}</span>
        <span className="hidden sm:inline">{MONTH_NAMES[m]}</span>
      </p>
      {mm !== null && (
        <p className="font-plex text-[13px] leading-[17px] text-center mt-1" style={{ color: MARIGOLD.soft }}>
          {fmt(mm, 1)} mm{lpa !== null && <> of {fmt(lpa, 1)}</>}
        </p>
      )}
    </div>
  );
}

// 100 drops due, the ones that fell are filled.
function Hundred({ name, pct, mm }: { name: string; pct: number; mm: number }) {
  return (
    <div>
      <div className="flex items-end justify-between gap-2">
        <p className="font-playfair text-[56px] leading-[48px] tracking-[-1px]">{pct}</p>
        <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} className="h-[58px] w-auto" aria-hidden>
          {subs.map((s) => (
            <use key={s.id} href={`#${s.id}`} style={{ fill: s.region === name ? "#12263f" : "#ffffff" }} />
          ))}
        </svg>
      </div>
      <p className="font-plex text-[15px] leading-5 font-semibold mt-2 min-h-[40px]">{name}</p>
      <p className="font-plex text-[13px] leading-[18px]" style={{ color: LAGOON.soft }}>{fmt(mm, 1)} mm fell</p>
      <svg viewBox="0 0 200 236" className="w-full h-auto mt-3" role="img" aria-label={`${name}: ${pct} of every 100 drops due`}>
        {Array.from({ length: 100 }, (_, i) => (
          <path key={i} d={DROP} transform={`translate(${(i % 10) * 20} ${Math.floor(i / 10) * 23.6})`} fill={i < pct ? "#2360d8" : "#ffffff"} fillOpacity={i < pct ? 1 : 0.75} />
        ))}
      </svg>
    </div>
  );
}

// Seasons hang from or stand on the 100% line. The pale band is the range IMD calls normal.
function Seasons() {
  const LO = 80;
  const HI = 114;
  const top = (v: number) => ((HI - v) / (HI - LO)) * 100;
  return (
    <div className="relative h-[360px] sm:h-[440px]" role="img" aria-label={`Season rainfall as a share of average: ${years.map((d) => `${d.year} ${d.pct}%`).join(", ")}`}>
      <div className="absolute inset-x-0 bg-white/60 rounded-[4px]" style={{ top: `${top(110)}%`, height: `${top(90) - top(110)}%` }} />
      <p className="absolute left-2 sm:left-3 w-[76px] sm:w-auto font-plex text-[13px] leading-[17px]" style={{ top: `calc(${top(110)}% + 8px)`, color: PETAL.soft }}>Normal band, 90 to 110%</p>
      <div className="absolute inset-x-0 h-[2px]" style={{ top: `${top(100)}%`, background: PETAL.ink }} />
      <div className="absolute inset-0 flex">
        {years.map((d) => {
          const up = d.pct >= 100;
          const now = d.year === SEASON_YEAR;
          const colour = now ? "#ea580c" : up ? "#2360d8" : "#f8b48a";
          const a = Math.min(top(100), top(d.pct));
          return (
            <div key={d.year} className="relative flex-1">
              <span className="absolute left-1/2 -translate-x-1/2 w-[3px] sm:w-1" style={{ top: `${a}%`, height: `${Math.abs(top(d.pct) - top(100))}%`, background: colour }} />
              <svg viewBox="0 0 20 24" className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 ${now ? "w-[34px] sm:w-[62px]" : "w-[22px] sm:w-[34px]"}`} style={{ top: `${top(d.pct)}%` }} aria-hidden>
                <path d={DROP} fill={colour} />
              </svg>
              <p
                className={`absolute inset-x-0 text-center font-playfair ${now ? "text-[26px] sm:text-[44px] [--g:22px] sm:[--g:42px]" : "text-[17px] sm:text-[26px] [--g:16px] sm:[--g:24px]"} leading-none`}
                style={{ top: up ? undefined : `calc(${top(d.pct)}% + var(--g))`, bottom: up ? `calc(${100 - top(d.pct)}% + var(--g))` : undefined }}
              >
                {d.pct}
                <span className="hidden sm:inline">%</span>
              </p>
              <p
                className={`absolute inset-x-0 text-center font-plex text-[13px] sm:text-[15px] leading-5 ${now ? "font-semibold" : ""}`}
                style={up ? { top: `calc(${top(100)}% + 6px)` } : { top: `calc(${top(100)}% - 26px)` }}
              >
                <span className="sm:hidden">{String(d.year).slice(2)}</span>
                <span className="hidden sm:inline">{d.year}</span>
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function MonsoonTracker() {
  const season = {
    mm: fmt(data.season.mm, 1),
    lpa: fmt(data.season.lpa_mm, 1),
    gap: fmt(data.season.lpa_mm - data.season.mm, 1),
    pct: data.season.pct,
    regions: Object.fromEntries(data.regions.map((r) => [r.name, r.pct])),
  };
  return (
    <div className="grid lg:grid-cols-12 gap-5">
      <Panel
        className="lg:col-span-12 rain-stage"
        headClass="max-w-[22ch] lg:max-w-[380px] xl:max-w-[22ch]"
        deckClass="max-w-[62ch] lg:max-w-[340px] xl:max-w-[46ch]"
        theme={STORM}
        title={`${countOf("Deficient")} of ${subs.length} subdivisions went short of rain. Only Odisha had excess`}
        deck="How far the 2026 monsoon ended from normal in each IMD subdivision, in per cent. Hover or tap the map or the bars for the details."
        source="IMD subdivision cumulative departure table, 1 June to 30 September 2026. Season totals as reported by Business Standard, citing IMD. Map drawn from Census 2011 districts by DataMeet (CC BY 4.0)."
        note="Arunachal Pradesh is labelled Large Deficient in the IMD table. That does not match the IMD legend, so it is shown as deficient. Map edges are simplified."
      >
        <MonsoonMap season={season} />
      </Panel>

      <Panel
        className="lg:col-span-5"
        theme={MARIGOLD}
        title="June gave 65% of its usual rain. Only July kept up"
        deck="Rain in each month as a share of that month's own average. The red dashes mark 100%."
        source="IMD figures as reported by Business Standard and ETV Bharat."
        note="Millimetres are shown where the sources give them."
      >
        <div className="grid grid-cols-4 gap-3 sm:gap-6 lg:gap-4">
          {data.months.map((m) => (
            <Gauge key={m.m} m={m.m} pct={m.pct} mm={m.mm} lpa={m.lpa_mm} />
          ))}
        </div>
      </Panel>

      <Panel
        className="lg:col-span-7"
        theme={LAGOON}
        title="Of every 100 drops due, the east and north east got 74"
        deck="Each block is 100 drops, the normal season for that region. Blue drops fell. White drops never came."
        source="IMD regional figures as reported by ETV Bharat and Business Standard. Not read from an IMD release."
      >
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-x-6 gap-y-9">
          {regions.map((r) => (
            <Hundred key={r.name} {...r} />
          ))}
        </div>
      </Panel>

      <Panel
        className="lg:col-span-12"
        headClass="lg:max-w-none"
        theme={PETAL}
        title="2026 is the only season in eleven outside the normal band"
        deck="June to September rain as a share of the long period average, 2016 to 2026. Seasons above the line were wetter than average."
        source="IMD end of season reports for 2016 to 2020 and 2025. IndianAgri table for 2021 to 2024."
        note="The scale runs from 80 to 114%, not from zero. The 2021 to 2024 values come from a secondary table and were not checked against IMD documents."
      >
        <Seasons />
      </Panel>

      <section className="lg:col-span-12 pt-8">
        <h2 className="font-playfair text-[34px] leading-[36px] sm:text-[46px] sm:leading-[48px] tracking-[-0.7px]">All 36 subdivisions</h2>
        <p className="font-plex text-base leading-6 text-muted mt-2">Departure from normal rainfall, driest first in each region.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 mt-7">
          {regions.map((r) => (
            <table key={r.name} className="w-full font-plex text-[15px] leading-5 self-start">
              <caption className="text-left font-semibold pb-2">{r.name}</caption>
              <thead className="sr-only">
                <tr><th>Subdivision</th><th>Departure from normal, per cent</th></tr>
              </thead>
              <tbody>
                {subs.filter((s) => s.region === r.name).map((s) => (
                  <tr key={s.id} className="border-t border-hair">
                    <td className="py-2 pr-3">{s.name}</td>
                    <td className="py-2 w-[64px] align-top">
                      <span className="block text-center rounded-[4px] font-semibold tabular-nums py-0.5" style={{ background: stepOf(s.v).fill, color: s.v > -40 ? "#12263f" : "#ffffff", boxShadow: "inset 0 0 0 1px #12263f1f" }}>
                        {signed(s.v)}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ))}
        </div>
      </section>
    </div>
  );
}
