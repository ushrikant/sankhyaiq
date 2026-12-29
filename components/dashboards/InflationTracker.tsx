import data from "@/data/inflation.json";
import Panel from "@/components/stage/Panel";
import { T } from "@/components/stage/themes";
import { At, Bands, Big, Grid, Mid, Name, Numbers, Plot, Small, Stroke, area, fmt, line, mLong, mShort, scale, signed } from "@/components/stage/kit";

const M = data.monthly;
const n = M.length;
const now = M[n - 1];
const prev = M[n - 2];
const BREAK = M.findIndex((m) => m.m === "2026-01");
const p2 = (v: number) => `${fmt(v, 2)}%`;
const SRC = "MoSPI and PIB, consumer price index press releases.";
const BASE = "Months to December 2025 use the 2012 base. From January 2026 the base is 2024, so rates across the change are not strictly like for like.";
const x = scale(0, n - 1, 2, 98);
const SHORT: Record<string, string> = {
  "Personal care, social protection and miscellaneous": "Personal care and other",
  "Housing, water, electricity, gas and fuels": "Housing, power and fuel",
  "Furnishings and household maintenance": "Furnishings and upkeep",
  "Information and communication": "Phones and internet",
  "Recreation, sport and culture": "Sport and culture",
  "Restaurants and accommodation": "Eating out and hotels",
  "Paan, tobacco and intoxicants": "Paan and tobacco",
  "Food and beverages": "Food and drinks",
};
const TAG = ["#ea580c", "#2360d8", "#0b8f63", "#12263f"];

const Months = () => <>{M.map((m, i) => (i % 5 === 0 ? <At key={m.m} x={x(i)} y={100} className={`${i ? "-translate-x-1/2" : ""} ${i === 5 ? "hidden sm:block" : ""} pt-2 font-plex text-[13px] whitespace-nowrap`}>{mShort(m.m)}</At> : null))}</>;

export default function InflationTracker() {
  const groups = [...data.latest.groups].sort((a, b) => b.value - a.value);
  const gmax = groups[0].value;
  const y = scale(-0.6, 7, 100, 0);
  const pts = M.map((m, i) => [x(i), y(m.headline)] as [number, number]);
  const lowI = M.reduce((a, m, i) => (m.headline < M[a].headline ? i : a), 0);
  const yf = scale(-6, 12, 100, 0);
  const food = M.map((m, i) => [x(i), yf(m.food)] as [number, number]);
  const split = M.map((m, i) => ({ ...m, i })).filter((m) => m.rural !== null && m.urban !== null);
  const [lo, hi] = data.rbi.tolerance_band;
  return (
    <Grid>
      <Panel
        className="lg:col-span-12"
        headClass="max-w-[34ch]"
        theme={T.brick}
        title={`Prices rose ${p2(now.headline)} in a year. ${SHORT[groups[0].name] ?? groups[0].name} rose ${p2(gmax)}`}
        deck={`Each tag hangs lower the faster prices rose. Rise in prices by group, ${mLong(now.m)} against a year earlier.`}
        source={`${SRC}`}
        note="The month is provisional. The new series has no separate fuel and light group."
      >
        <div className="hidden lg:block absolute inset-x-0 top-0 h-[5px] rounded-full bg-[#e8edf3]" aria-hidden />
        <div className="hidden lg:flex gap-2 h-[520px]">
          {groups.map((g, i) => (
            <div key={g.name} className="flex-1 min-w-0 flex flex-col items-center" data-tip={`${p2(g.value)}|${g.name}`}>
              <span className="w-[2px] bg-[#4c5a6e]" style={{ height: 14 + (g.value / gmax) * 330 }} />
              <svg viewBox="0 0 90 26" className="w-full h-auto block -mb-px" aria-hidden><path d="M0 26 24 2a6 6 0 0 1 4-2h34a6 6 0 0 1 4 2l24 24Z" fill={TAG[i % 4]} /><circle cx="45" cy="13" r="5" fill="#ea580c" /></svg>
              <div className="w-full rounded-b-[6px] px-1.5 pb-3 pt-1 text-center text-[#ffffff]" style={{ background: TAG[i % 4] }}>
                <p className="font-playfair text-[27px] leading-[29px]">{fmt(g.value, 1)}%</p>
                <Small className="break-words">{SHORT[g.name] ?? g.name}</Small>
              </div>
            </div>
          ))}
        </div>
        <ul className="lg:hidden border-l-[5px] border-[#e8edf3] space-y-2">
          {groups.map((g, i) => (
            <li key={g.name} className="flex items-center" data-tip={`${p2(g.value)}|${g.name}`}>
              <span className="h-[2px] bg-[#4c5a6e] shrink-0" style={{ width: `${4 + (g.value / gmax) * 34}%` }} />
              <span className="rounded-[6px] px-3 py-1.5 text-[#ffffff] flex items-baseline gap-2" style={{ background: TAG[i % 4] }}><b className="font-playfair text-[22px] leading-[24px]">{fmt(g.value, 1)}%</b><span className="font-plex text-[13px] leading-[16px]">{SHORT[g.name] ?? g.name}</span></span>
            </li>
          ))}
        </ul>
      </Panel>

      <Panel
        className="lg:col-span-12"
        headClass="max-w-[36ch]"
        theme={T.ocean}
        title={`From ${p2(M[lowI].headline)} to ${p2(now.headline)} in ${n - 1 - lowI} months`}
        deck={`Headline inflation by month. The grey band is the RBI range of ${lo} to ${hi}%. The dashed line inside it is the ${data.rbi.cpi_target}% target.`}
        source={`${SRC} The repo rate is from the RBI.`}
        note={`${BASE} The target and range are the standard RBI framework and were not read from an RBI page.`}
      >
        <div className="grid lg:grid-cols-[minmax(0,1fr)_230px] gap-10">
          <Plot
            className="h-[300px] sm:h-[400px] mb-8"
            label="Headline inflation by month"
            svg={
              <>
                <rect x={0} width={100} y={y(hi)} height={y(lo) - y(hi)} fill="#12263f" fillOpacity={0.12} />
                <Stroke d={`M0 ${y(4)}H100`} c="#f8b48a" w={2} dash="8 6" />
                <path d={area(pts, y(0))} fill="#a63c05" fillOpacity={0.55} />
                <Stroke d={`M0 ${y(0)}H100`} c="#12263f" w={1.5} />
                <Stroke d={`M${(x(BREAK) + x(BREAK - 1)) / 2} 0V100`} c="#2360d8" w={1.5} dash="2 5" />
                <Stroke d={line(pts)} c="#12263f" w={4} />
              </>
            }
          >
            <At x={36} y={y(4)} className="-translate-y-[24px] font-plex text-[13px] text-[#c2410c] font-semibold">Target 4%</At>
            <At x={(x(BREAK) + x(BREAK - 1)) / 2} y={0} className="-translate-x-full pr-2 font-plex text-[13px] text-[#2360d8]">2012 base</At>
            <At x={(x(BREAK) + x(BREAK - 1)) / 2} y={0} className="pl-2 font-plex text-[13px] text-[#2360d8]">2024 base</At>
            {[lowI, n - 1].map((i) => <At key={i} x={x(i)} y={y(M[i].headline)} className="w-4 h-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f8b48a] ring-[3px] ring-[#e8edf3]" />)}
            <At x={x(lowI)} y={y(M[lowI].headline)} className="-translate-x-1/2 -translate-y-[84px] font-playfair text-[20px] sm:text-[28px] leading-[28px]">{p2(M[lowI].headline)}</At>
            <Bands colour="#12263f" items={M.map((m, i) => ({ x: x(i), tip: `${p2(m.headline)}|${mLong(m.m)}|Food ${signed(m.food, 2)}%` }))} />
            <Months />
          </Plot>
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-6 content-start">
            <div><Big className="!text-[72px] !leading-[66px]" c="#f8b48a">{p2(now.headline)}</Big><Name className="mt-2">Headline, {mLong(now.m)}</Name><Small c="#4c5a6e">{signed(now.headline - prev.headline, 2)} points on {mLong(prev.m)}</Small></div>
            <div><Mid>{p2(data.rbi.repo_rate)}</Mid><Name className="mt-1">RBI repo rate</Name><Small c="#4c5a6e">Since 4 December 2026</Small></div>
          </div>
        </div>
      </Panel>

      <Panel
        className="lg:col-span-7"
        theme={T.lime}
        title="Food swings far wider than the headline"
        deck="Food inflation by month. Below the line, food was cheaper than a year earlier."
        source={SRC}
        note={BASE}
      >
        <div className="relative flex gap-[3px] h-[320px] lg:h-[450px]">
          {M.map((m) => {
            const zero = yf(0), v = yf(m.food);
            return (
              <div key={m.m} className="relative flex-1" data-tip={`${signed(m.food, 2)}%|Food, ${mLong(m.m)}|Headline ${signed(m.headline, 2)}%`}>
                <span className={`absolute inset-x-0 ${m.food >= 0 ? "rounded-t-full" : "rounded-b-full"}`} style={{ top: `${Math.min(zero, v)}%`, height: `${Math.max(1, Math.abs(v - zero))}%`, background: m.food >= 0 ? "#2360d8" : "#ea580c" }} />
              </div>
            );
          })}
          <span className="absolute inset-x-0 h-[2px] bg-[#e8edf3] pointer-events-none" style={{ top: `${yf(0)}%` }} />
          <p className="absolute right-0 bottom-0 text-right font-playfair text-[30px] leading-[32px] pointer-events-none">{p2(now.food)}<span className="block font-plex text-[13px] leading-[18px]">{mLong(now.m)}</span></p>
        </div>
        <div className="flex justify-between font-plex text-[13px] mt-2"><span>{mShort(M[0].m)}</span><span>{mShort(now.m)}</span></div>
        <Small className="mt-2">Peak {p2(Math.max(...food.map((_, i) => M[i].food)))} in {mLong(M.reduce((a, b) => (b.food > a.food ? b : a)).m)}. Low {signed(Math.min(...M.map((m) => m.food)), 2)}% in {mLong(M.reduce((a, b) => (b.food < a.food ? b : a)).m)}.</Small>
      </Panel>

      <Panel
        className="lg:col-span-5"
        theme={T.lilac}
        title="Villages now feel it more than towns"
        deck="Rural and urban inflation in each month where both were read. The colour of the bar shows who paid more."
        source={SRC}
        note="January to July 2025 are missing because those releases were not read."
      >
        <ul className="space-y-[7px]">
          {split.map((m) => {
            const s = scale(-0.5, 7, 0, 100);
            const a = m.rural as number, b = m.urban as number;
            const c = a > b ? "#153f96" : "#9dbbf2";
            return (
              <li key={m.m} className="grid grid-cols-[58px_minmax(0,1fr)] items-center gap-2" data-tip={`${mLong(m.m)}|Rural ${p2(a)}|Urban ${p2(b)}`}>
                <span className="font-plex text-[13px]">{mShort(m.m)}</span>
                <span className="relative h-[14px] block">
                  <span className="absolute top-[5px] h-1 rounded-full" style={{ left: `${Math.min(s(a), s(b))}%`, width: `${Math.abs(s(a) - s(b))}%`, background: c }} />
                  <span className="absolute w-[14px] h-[14px] rounded-full -translate-x-1/2 bg-[#153f96]" style={{ left: `${s(a)}%` }} />
                  <span className="absolute w-[14px] h-[14px] rounded-full -translate-x-1/2 bg-[#9dbbf2]" style={{ left: `${s(b)}%` }} />
                </span>
              </li>
            );
          })}
        </ul>
        <div className="flex gap-8 mt-6">
          <div><Mid c="#153f96">{p2(now.rural as number)}</Mid><Name>Rural</Name></div>
          <div><Mid c="#0b8f63">{p2(now.urban as number)}</Mid><Name>Urban</Name></div>
        </div>
      </Panel>

      <div className="lg:col-span-12 pt-4">
        <Numbers
          note={`Per cent change on a year earlier. Food is the combined consumer food price index. ${mLong(now.m)} is provisional.`}
          columns={["Month", "Headline", "Rural", "Urban", "Food", "Base year"]}
          rows={[...M].reverse().map((m) => [mLong(m.m), fmt(m.headline, 2), m.rural === null ? "Not read" : fmt(m.rural, 2), m.urban === null ? "Not read" : fmt(m.urban, 2), signed(m.food, 2), m.m >= "2026-01" ? "2024" : "2012"])}
        />
        <Numbers title={`Every group, ${mLong(now.m)}`} columns={["Group", "Inflation, %"]} rows={groups.map((g) => [g.name, fmt(g.value, 2)])} />
      </div>
    </Grid>
  );
}
