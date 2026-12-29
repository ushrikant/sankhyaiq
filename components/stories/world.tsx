import pop from "@/data/india-china-population.json";
import co2 from "@/data/co2-per-person.json";
import share from "@/data/gdp-share.json";
import { T } from "@/components/stage/themes";
import { At, Bands, Field, Keys, Mid, Name, Plot, Small, Stroke, area, fmt, line, scale } from "@/components/stage/kit";
import StoryPanel from "./StoryPanel";

type P = [number, number];
const at = (s: P[], y: number) => s.find((p) => p[0] === y)?.[1];

export function TwoGiants() {
  const o = pop.observed as unknown as Record<string, P[]>, p = pop.projected as unknown as Record<string, P[]>;
  const I = [...o.India, ...p.India], C = [...o.China, ...p.China];
  const x = scale(1950, 2100, 0, 88), y = scale(0, 1800, 100, 2);
  const L = (s: P[]) => s.map(([a, v]) => [x(a), y(v)] as [number, number]);
  const cut = I.findIndex(([a, v]) => v > (at(C, a) ?? Infinity));
  const Cx = C.map((c) => c[0]);
  const gap = (a: P[], b: P[]) => `${line(L(a))}${line(L([...b].reverse())).replace("M", "L")}Z`;
  const yr = I[cut][0];
  const last = (s: P[]) => s[s.length - 1][1];
  return (
    <StoryPanel theme={T.marigold} title="India passed China in the early 2020s and the gap is set to grow" deck="Population in millions, 1950 to 2100. Orange shows by how much China led. Blue shows by how much India leads. After 2024 the figures are UN projections." source="UN World Population Prospects 2024." note="Projections are mid-year values from the medium variant. The high and low variants differ by several hundred million by 2100.">
      <Keys className="mb-5" items={[{ c: "#2360d8", t: "India" }, { c: "#ea580c", t: "China" }]} />
      <Plot
        className="h-[350px] sm:h-[480px] mb-8"
        label="Population of India and China from 1950 to 2100"
        svg={<>
          <path d={gap(C.filter((c) => c[0] <= yr), I.filter((c) => c[0] <= yr))} fill="#f8b48a" />
          <path d={gap(I.filter((c) => c[0] >= yr), C.filter((c) => c[0] >= yr && Cx.includes(c[0])))} fill="#9dbbf2" />
          <Stroke d={`M${x(2024)} 0V100`} c="#12263f" w={1.5} dash="3 5" />
          <Stroke d={line(L(o.India))} c="#2360d8" w={5} /><Stroke d={line(L(o.China))} c="#ea580c" w={5} />
          <Stroke d={line(L([[2024, at(o.India, 2024)!], ...p.India]))} c="#2360d8" w={4} dash="2 9" /><Stroke d={line(L([[2024, at(o.China, 2024)!], ...p.China]))} c="#ea580c" w={4} dash="2 9" />
        </>}
      >
        <At x={x(2024)} y={100} className="-translate-y-[28px] pl-2 font-plex text-[13px] whitespace-nowrap">Projected after 2024</At>
        <At x={89} y={y(last(I))} className="-translate-y-1/2"><span className="font-playfair text-[21px] sm:text-[32px] leading-none">{fmt(last(I))}</span></At>
        <At x={89} y={y(last(C))} className="-translate-y-1/2"><span className="font-playfair text-[21px] sm:text-[32px] leading-none">{fmt(last(C))}</span></At>
        <At x={2} y={y(1010)} className="hidden sm:block pointer-events-none"><Name className="text-[#12263f]">China ahead</Name></At>
        <At x={x(2064)} y={y(1320)} className="hidden sm:block pointer-events-none -translate-x-1/2"><Name>India ahead</Name></At>
        {[1950, 1975, 2000, 2050, 2100].map((v, i) => <At key={v} x={x(v)} y={100} className={`${i ? "-translate-x-1/2" : ""} ${i === 1 ? "hidden sm:block" : ""} pt-2 font-plex text-[13px]`}>{v}</At>)}
        <Bands colour="#12263f" items={I.filter((q) => q[0] % 5 === 0 || q[0] === 2024).filter((q) => at(C, q[0])).map(([a, v]) => ({ x: x(a), tip: `${a}${a > 2024 ? ", projected" : ""}|India ${fmt(v)} million|China ${fmt(at(C, a)!)} million` }))} />
      </Plot>
    </StoryPanel>
  );
}

const CLOUD = "M24 60C8 60 0 50 0 39c0-10 8-18 18-19C21 8 32 0 45 0c12 0 22 6 27 16 4-2 8-2 12-1 9 2 15 9 16 18 7 3 10 8 10 14 0 8-7 13-15 13Z";
export function CarbonClouds() {
  const e = (k: string) => { const s = (co2 as unknown as Record<string, P[]>)[k]; return s[s.length - 1][1]; };
  const L: [string, number, string][] = [["India", e("India"), "#ea580c"], ["World", e("World"), "#2360d8"], ["European Union", e("European Union (27)"), "#9dbbf2"], ["China", e("China"), "#0b8f63"], ["United States", e("United States"), "#12263f"]];
  const m = L[4][1];
  return (
    <StoryPanel theme={T.sky} title="One American emits as much as six Indians" deck="Carbon dioxide per person in 2024, in tonnes. The area of each cloud follows the number." source="Global Carbon Budget 2025, via Our World in Data." note="Fossil fuels and cement. Emissions from land use change are left out.">
      <ul className="sm:hidden space-y-4">
        {L.map(([n, v, c]) => (
          <li key={n} className="flex items-center gap-4" data-tip={`${fmt(v, 1)} tonnes|Per person, ${n}`}>
            <svg viewBox="0 0 110 60" className="h-auto shrink-0" style={{ width: `${Math.sqrt(v / m) * 62}%` }} aria-hidden><path d={CLOUD} fill={c} /></svg>
            <span><Mid className="!text-[32px] !leading-[32px]" c={n === "India" ? "#f8b48a" : undefined}>{fmt(v, 1)}</Mid><Name>{n}</Name></span>
          </li>
        ))}
      </ul>
      <div className="hidden sm:flex flex-wrap items-end justify-between gap-x-4 gap-y-8">
        {L.map(([n, v, c]) => (
          <div key={n} data-tip={`${fmt(v, 1)} tonnes|Per person, ${n}`} style={{ width: `${Math.max(10, Math.sqrt(v / m) * 26)}%`, minWidth: 84 }}>
            <svg viewBox="0 0 110 60" className="h-auto block" style={{ width: `${Math.min(100, (Math.sqrt(v / m) * 26 * 100) / Math.max(10, Math.sqrt(v / m) * 26))}%` }} aria-hidden><path d={CLOUD} fill={c} /></svg>
            <Mid className="mt-3" c={n === "India" ? "#f8b48a" : undefined}>{fmt(v, 1)}</Mid><Name>{n}</Name>
          </div>
        ))}
      </div>
    </StoryPanel>
  );
}
export function CarbonPaths() {
  const S = co2 as unknown as Record<string, P[]>;
  const L: [string, string][] = [["United States", "#12263f"], ["China", "#0b8f63"], ["World", "#2360d8"], ["India", "#ea580c"]];
  const x = scale(1950, 2024, 0, 87), y = scale(0, 23.5, 100, 2);
  return (
    <StoryPanel theme={T.storm} title="America is coming down. China went past Europe. India is still low" deck="Tonnes of carbon dioxide per person each year, 1950 to 2024." source="Global Carbon Budget 2025, via Our World in Data." note="Fossil fuels and cement. Emissions from land use change are left out.">
      <Keys className="mb-5" items={L.map(([n, c]) => ({ c, t: n }))} />
      <Plot
        className="h-[340px] sm:h-[460px] mb-8"
        label="Carbon dioxide per person from 1950 to 2024"
        svg={<>{[5, 10, 15, 20].map((v) => <Stroke key={v} d={`M0 ${y(v)}H87`} c="#12263f2b" w={1} />)}{L.map(([n, c]) => { const p = S[n].map(([a, v]) => [x(a), y(v)] as [number, number]); return <g key={n}>{n === "India" && <path d={area(p)} fill="#fde5d6" />}<Stroke d={line(p)} c={c} w={n === "India" ? 5 : 4} /></g>; })}</>}
      >
        {[5, 10, 15, 20].map((v) => <At key={v} x={0} y={y(v)} className="-translate-y-[20px] font-plex text-[13px]">{v} t</At>)}
        {L.map(([n, c]) => { const v = S[n][S[n].length - 1][1]; return <At key={n} x={88} y={y(v)} className="-translate-y-1/2 font-playfair text-[21px] sm:text-[30px] leading-none whitespace-nowrap" style={{ color: ({ "#f8b48a": "#c2410c", "#9dbbf2": "#2360d8" } as Record<string, string>)[c] ?? c }}>{fmt(v, 1)} t</At>; })}
        {[1950, 1975, 2000, 2024].map((v, i) => <At key={v} x={x(v)} y={100} className={`${i ? "-translate-x-1/2" : ""} pt-2 font-plex text-[13px]`}>{v}</At>)}
        <Bands colour="#12263f" items={S.India.map(([a]) => ({ x: x(a), tip: `${a}|${L.map(([n]) => `${n} ${fmt(at(S[n], a) ?? 0, 1)} t`).join("|")}` }))} />
      </Plot>
    </StoryPanel>
  );
}
export function CarbonStock() {
  const L: [string, number, string][] = [["United States", 23.5, "#12263f"], ["China", 15.4, "#0b8f63"], ["India", 3.6, "#ea580c"], ["Everyone else", 57.5, "#c9d3df"]];
  const cells = [47, 31, 7, 115];
  const seq = cells.flatMap((n, i) => Array(n).fill(i) as number[]);
  return (
    <StoryPanel theme={T.lime} title="India's share of all the carbon ever emitted is 3.6%" deck="Every block is half a per cent of the fossil carbon dioxide emitted from 1750 to 2024." source="Global Carbon Budget 2025, via Our World in Data." note="The last group is worked out as the remainder.">
      <Field n={200} cols={25} d="M2 0h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2Z" gw={20} gh={20} pad={1.14} label={L.map((l) => `${l[0]} ${l[1]}%`).join(", ")} fill={(i) => L[seq[i]][2]} tip={(i) => `${fmt(L[seq[i]][1], 1)}%|${L[seq[i]][0]}`} />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 mt-7">{L.map(([n, v, c]) => <div key={n}><span className="block w-9 h-3 rounded-full mb-2" style={{ background: c }} /><Mid>{fmt(v, 1)}%</Mid><Name>{n}</Name></div>)}</div>
    </StoryPanel>
  );
}

export function ShareTides() {
  const S = share as unknown as Record<string, P[]>;
  const L: [string, string][] = [["United States", "#12263f"], ["China", "#0b8f63"], ["India", "#ea580c"]];
  const x = scale(1850, 2022, 0, 100), top = Math.max(...L.flatMap(([n]) => S[n].filter((p) => p[0] >= 1850).map((p) => p[1])));
  const y = scale(0, top, 100, 0);
  return (
    <StoryPanel theme={T.cobalt} title="Three tides of the world economy" deck="Share of world output from 1850 to 2022, in 2011 international dollars. All three are drawn at the same scale." source="Maddison Project Database 2023, via Our World in Data." note="Values before 1950 are decades apart. Figures before 1947 are historical estimates and carry wide margins.">
      <div className="space-y-6">
        {L.map(([n, c]) => {
          const s = S[n].filter((p) => p[0] >= 1850), p = s.map(([a, v]) => [x(a), y(v)] as [number, number]), last = s[s.length - 1];
          const peak = s.reduce((a, b) => (b[1] > a[1] ? b : a)), low = s.reduce((a, b) => (b[1] < a[1] ? b : a));
          return (
            <div key={n} className="grid grid-cols-[88px_minmax(0,1fr)] sm:grid-cols-[170px_minmax(0,1fr)] gap-4 items-end border-b border-hair">
              <div className="pb-2"><Mid c={c}>{fmt(last[1], 1)}%</Mid><Name>{n}</Name><Small c="#4c5a6e">{n === "United States" ? `Peak ${fmt(peak[1], 1)}% in ${peak[0]}` : `Low ${fmt(low[1], 1)}% in ${low[0]}`}</Small></div>
              <Plot className="h-[120px] sm:h-[150px]" label={`${n} share of world output`} svg={<><path d={area(p)} fill={c} />{[1947, 1991].map((v) => <Stroke key={v} d={`M${x(v)} 0V100`} c="#12263f88" w={1} dash="3 5" />)}</>}>
                <Bands colour="#e8edf3" items={s.map(([a, v]) => ({ x: x(a), tip: `${fmt(v, 1)}%|${n}, ${a}` }))} />
              </Plot>
            </div>
          );
        })}
      </div>
      <div className="relative ml-[104px] sm:ml-[186px] h-6 mt-2 font-plex text-[13px]">{[1850, 1900, 1947, 1991, 2022].map((v, i) => <span key={v} className={`absolute ${i === 3 ? "hidden sm:inline" : ""} ${i === 4 ? "-translate-x-full" : i ? "-translate-x-1/2" : ""}`} style={{ left: `${x(v)}%` }}>{v}</span>)}</div>
    </StoryPanel>
  );
}
