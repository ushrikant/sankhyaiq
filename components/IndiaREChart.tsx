import { At, Keys, Plot, Stroke, fmt, r2 } from "@/components/stage/kit";

// Cumulative capacity in GW at each financial year end (31 March), plus the latest month.
// Built from MNRE's "Year wise Achievements" (cumulative to March 2014 plus yearly additions)
// and the MNRE physical progress page as on 31 August 2026. Large hydro is excluded, as in MNRE's series.
// Biomass = bagasse and non-bagasse cogeneration plus waste to energy.
// Year, small hydro, bio-power, wind, solar.
const DATA: [string, number, number, number, number][] = [
  ["2014", 3.8, 8.18, 21.04, 2.82],
  ["2015", 4.06, 8.55, 23.35, 3.99],
  ["2016", 4.27, 8.92, 26.78, 7.12],
  ["2017", 4.38, 9.12, 32.28, 12.78],
  ["2018", 4.49, 9.67, 34.15, 22.35],
  ["2019", 4.59, 10.1, 35.63, 29.1],
  ["2020", 4.68, 10.22, 37.74, 35.61],
  ["2021", 4.79, 10.53, 39.25, 41.24],
  ["2022", 4.85, 10.68, 40.36, 54],
  ["2023", 4.94, 10.8, 42.63, 66.78],
  ["2024", 5, 10.94, 45.89, 81.81],
  ["2025", 5.1, 11.58, 50.04, 105.65],
  ["2026", 5.17, 11.75, 56.09, 150.26],
  ["Aug 26", 5.18, 11.75, 58.52, 168.04],
];
const KINDS = [["Small hydro", "#12263f"], ["Bio-power", "#0b8f63"], ["Wind", "#2360d8"], ["Solar", "#ea580c"]] as const;
const TOP = 260, total = (r: (typeof DATA)[number]) => r[1] + r[2] + r[3] + r[4];

export default function IndiaREChart() {
  const w = 100 / DATA.length;
  return (
    <>
      <Keys className="mb-8" items={[...KINDS].reverse().map(([t, c]) => ({ t, c }))} />
      <Plot label={`Renewable power rose from ${fmt(total(DATA[0]), 1)} GW in 2014 to ${fmt(total(DATA[13]), 1)} GW in August 2026`} svg={<>
        {[50, 100, 150, 200, 250].map((v) => <Stroke key={v} d={`M0 ${r2(100 - (v / TOP) * 100)}H100`} c="#dde3ea" w={1} />)}
        {DATA.map((r, i) => { let y = 100; return KINDS.map(([k, c], j) => { const h = ((r[j + 1] as number) / TOP) * 100; y -= h; return <rect key={k} x={r2(i * w + w * 0.12)} width={r2(w * 0.76)} y={r2(y)} height={r2(h)} fill={c} />; }); })}
      </>}>
        {DATA.map((r, i) => <div key={r[0]} data-tip={`${fmt(total(r), 1)} GW|${r[0]}|${KINDS.map(([k], j) => `${k} ${fmt(r[j + 1] as number, 1)}`).join("|")}`} className="absolute inset-y-0" style={{ left: `${r2(i * w)}%`, width: `${r2(w)}%` }} />)}
        {DATA.map((r, i) => <At key={r[0]} x={i * w + w / 2} y={100 - (total(r) / TOP) * 100} className={`-translate-x-1/2 -translate-y-full pb-1 font-playfair text-[16px] sm:text-[22px] leading-6 pointer-events-none ${i % 3 === 1 || i === 13 ? "" : "hidden sm:block"}`}>{fmt(total(r))}</At>)}
      </Plot>
      <div className="flex mt-2">{DATA.map((r, i) => <span key={r[0]} className={`flex-1 text-center font-plex text-[13px] leading-4 text-muted ${i % 3 === 1 || i === 13 ? "" : "invisible sm:visible"}`}>{r[0]}</span>)}</div>
    </>
  );
}
