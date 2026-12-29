import { T } from "@/components/stage/themes";
import { At, Bands, Field, Keys, Mid, Name, Plot, Small, Stroke, area, fmt, line, scale } from "@/components/stage/kit";
import StoryPanel from "./StoryPanel";

const RUNS: [number, number][] = [[2010, 5.4e16], [2011, 5.2e16], [2012, 6.0e17], [2013, 2.61e18], [2014, 2.98e20], [2015, 3.8e20], [2016, 6.62e21], [2017, 8.43e20], [2018, 8.74e21], [2019, 1.08e23], [2020, 3.14e23], [2021, 2.05e24], [2022, 2.74e24], [2023, 5.0e25], [2024, 3.8e25], [2025, 5.0e26], [2026, 1.0e27]];
const sci = (v: number) => { const e = Math.floor(Math.log10(v)); return `${fmt(v / 10 ** e, 1)} × 10^${e}`; };

export function ComputeRace() {
  const x = scale(2010, 2026, 6, 97), y0 = scale(16, 27.4, 100, 0), y = (v: number) => y0(Math.log10(v));
  const ai = RUNS.map(([a, v]) => [x(a), y(v)] as [number, number]);
  // Moore's Law as stairs: one doubling every two years from the 2010 level.
  const stairs: [number, number][] = [];
  for (let a = 2010; a <= 2026; a += 2) { const v = y(5.4e16 * 2 ** ((a - 2010) / 2)); if (a > 2010) stairs.push([x(a), stairs[stairs.length - 1][1]]); stairs.push([x(a), v]); }
  return (
    <StoryPanel theme={T.space} title="AI training took a rocket. Moore's Law took the stairs" deck="Computing used by the largest AI training run of each year, in operations. Each line up the grid is 100 times more." source="Epoch AI, Data on Notable AI Models (CC BY 4.0), accessed 3 October 2026." note="The stairs show one doubling every two years from the 2010 level. Some recent values are Epoch estimates marked speculative.">
      <div className="flex flex-wrap gap-x-12 gap-y-4 mb-7">
        <div><Mid c="#2360d8">18 billion times</Mid><Name>growth in AI computing since 2010</Name></div>
        <div><Mid c="#ea580c">256 times</Mid><Name>at the pace of Moore&apos;s Law</Name></div>
      </div>
      <Plot
        className="h-[340px] sm:h-[460px] mb-8"
        label="Largest AI training run each year against Moore's Law"
        svg={<>
          {[17, 19, 21, 23, 25, 27].map((e) => <Stroke key={e} d={`M6 ${y0(e)}H100`} c="#12263f22" w={1} />)}
          <path d={area(ai)} fill="#9dbbf2" fillOpacity={0.55} />
          <path d={area(stairs)} fill="#ea580c" />
          <Stroke d={line(ai)} c="#2360d8" w={5} />
        </>}
      >
        {[17, 19, 21, 23, 25, 27].map((e) => <At key={e} x={0} y={y0(e)} className="-translate-y-1/2 font-plex text-[13px]">10<sup>{e}</sup></At>)}
        {[2010, 2014, 2018, 2022, 2026].map((a) => <At key={a} x={x(a)} y={100} className="-translate-x-1/2 pt-2 font-plex text-[13px]">{a}</At>)}
        <Bands colour="#12263f" items={RUNS.map(([a, v]) => ({ x: x(a), tip: `${sci(v)}|Largest run of ${a}, in operations` }))} />
      </Plot>
    </StoryPanel>
  );
}

const MODELS: [string, string, number, string, string][] = [["AlexNet", "Sep 2012", 4.7e17, "4.7 × 10^17", "Confident"], ["Transformer", "Jun 2017", 7.4e18, "7.4 × 10^18", "Confident"], ["BERT-Large", "Oct 2018", 2.9e20, "2.9 × 10^20", "Confident"], ["GPT-3", "May 2020", 3.1e23, "3.1 × 10^23", "Confident"], ["PaLM", "Apr 2022", 2.5e24, "2.5 × 10^24", "Confident"], ["Llama 3.1 405B", "Jul 2024", 3.8e25, "3.8 × 10^25", "Confident"], ["Grok 4", "Jul 2025", 5.0e26, "5.0 × 10^26", "Speculative"]];
export function ModelBlocks() {
  const base = Math.log10(4.7e17) - 1;
  const C = ["#12263f", "#0b8f63", "#2360d8", "#9dbbf2", "#ea580c", "#f8b48a", "#12263f"];
  return (
    <StoryPanel theme={T.lime} title="Every block is ten times more computing" deck="Training compute of landmark models, starting from AlexNet. A part block is a part of a tenfold step." source="Epoch AI, Data on Notable AI Models." note="Epoch marks the Grok 4 figure as speculative. The rest are marked confident.">
      <ul className="space-y-4">
        {MODELS.map(([n, d, v, s, c], k) => {
          const steps = Math.log10(v) - base;
          return (
            <li key={n} className="grid grid-cols-[92px_minmax(0,1fr)] sm:grid-cols-[150px_minmax(0,1fr)_130px] gap-3 items-center" data-tip={`${s}|${n}, ${d}|Epoch: ${c.toLowerCase()}`}>
              <span><Name>{n}</Name><Small>{d}</Small></span>
              <span className="flex gap-1 h-10">
                {Array.from({ length: 11 }, (_, i) => <span key={i} className="flex-1 rounded-[4px] bg-[#12263f1f] overflow-hidden"><span className="block h-full" style={{ width: `${Math.max(0, Math.min(1, steps - i)) * 100}%`, background: C[k] }} /></span>)}
              </span>
              <span className="hidden sm:block font-playfair text-[22px]">{s.split("^")[0]}<sup>{s.split("^")[1]}</sup></span>
            </li>
          );
        })}
      </ul>
    </StoryPanel>
  );
}

const PHONE = "M3 0h12a3 3 0 0 1 3 3v28a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3V3a3 3 0 0 1 3-3Zm0 4v23h12V4Z";
export function DataPrice() {
  const r = 150, s = r / Math.sqrt(269 / 8.31);
  const Coin = ({ cx, cy, rr, t }: { cx: number; cy: number; rr: number; t: string }) => (
    <g><circle cx={cx} cy={cy} r={rr} fill="#ea580c" /><circle cx={cx} cy={cy} r={rr * 0.86} fill="none" stroke="#f8b48a" strokeWidth={rr * 0.03} strokeDasharray={`${rr * 0.05} ${rr * 0.05}`} /><text x={cx} y={cy + rr * 0.27} textAnchor="middle" fontSize={rr * 0.76} fill="#ffffff" style={{ fontFamily: "var(--font-playfair)" }}>{t}</text></g>
  );
  return (
    <StoryPanel theme={T.marigold} title="One gigabyte went from Rs 269 to Rs 8.31" deck="Average cost of 1 GB of mobile data. The size of each coin follows the price." source="Minister of State for Communications, statement to Parliament as reported by All India Radio, December 2024, based on TRAI data.">
      <div className="grid grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] items-end gap-6">
        <div data-tip="Rs 269|1 GB in March 2014"><svg viewBox="0 0 300 300" className="w-full max-w-[420px] h-auto"><Coin cx={150} cy={150} rr={r} t="269" /></svg><Name className="mt-3">March 2014</Name></div>
        <div data-tip="Rs 8.31|1 GB in June 2024"><svg viewBox={`0 0 ${300 / 1.7} ${s * 2}`} className="w-full max-w-[247px] h-auto"><Coin cx={s} cy={s} rr={s} t="8" /></svg><Mid className="mt-3">Rs 8.31</Mid><Name className="mt-1">June 2024</Name></div>
      </div>
    </StoryPanel>
  );
}
export function NewUsers() {
  return (
    <StoryPanel theme={T.storm} title="Cheap data brought 72 crore more Indians online" deck="Each phone is one crore internet users." source="Minister of State for Communications, statement to Parliament as reported by All India Radio, December 2024, based on TRAI data." note="25.15 crore users in March 2014 and 96.9 crore in June 2024, rounded to whole phones.">
      <Field n={97} cols={20} d={PHONE} gw={18} gh={34} pad={1.3} className="w-full h-auto hidden sm:block" label="25 crore users in 2014, 97 crore in 2024" fill={(i) => (i < 25 ? "#ea580c" : "#2360d8")} tip={(i) => (i < 25 ? "25.15 crore|Online by March 2014" : "72 crore more|Came online by June 2024")} />
      <Field n={97} cols={12} d={PHONE} gw={18} gh={34} pad={1.3} className="w-full h-auto sm:hidden" label="25 crore users in 2014, 97 crore in 2024" fill={(i) => (i < 25 ? "#ea580c" : "#2360d8")} />
      <Keys className="mt-6" items={[{ c: "#ea580c", t: "Online by March 2014" }, { c: "#2360d8", t: "Came online by June 2024" }]} />
    </StoryPanel>
  );
}
