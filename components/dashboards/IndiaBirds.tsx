import data from "@/data/birds.json";
import Panel from "@/components/stage/Panel";
import { T } from "@/components/stage/themes";
import { Grid, Keys, Mid, Name, Numbers, fmt, r2, rnd } from "@/components/stage/kit";

const lt = data.longTerm.categories, cur = data.current.categories, pr = data.priority.categories;
const nOf = (g: typeof lt, l: string) => g.find((c) => c.label === l)!.count;
const SRC = "State of India's Birds partnership, SoIB 2023 counts as reported by Factly and IAS Score.";
const BIRD = "M0 4C-3-1-8-3-13-2-8 0-5 3-3 7L0 10 3 7C5 3 8 0 13-2 8-3 3-1 0 4Z";
const FALL = "#ea580c", STEADY = "#ffffff", RISE = "#0b8f63";

// Every bird is one species. A flock is spread evenly over its own band of sky with a little scatter.
function flock(n: number, x0: number, x1: number, y0: number, y1: number, seed: number) {
  const ratio = (x1 - x0) / (y1 - y0);
  const cols = Math.ceil(Math.sqrt(n * ratio * 0.72)), rows = Math.ceil(n / cols);
  return Array.from({ length: n }, (_, i) => {
    const c = i % cols, r = Math.floor(i / cols);
    return [r2(x0 + ((c + 0.5 + (r % 2 ? 0.25 : -0.25) + (rnd(i + seed) - 0.5) * 0.35) / cols) * (x1 - x0)), r2(y0 + ((r + 0.5 + (rnd(i * 3 + seed) - 0.5) * 0.4) / rows) * (y1 - y0))];
  });
}

export default function IndiaBirds() {
  const down = nOf(lt, "Declined"), flat = nOf(lt, "Stable"), up = nOf(lt, "Increased");
  const total = data.longTerm.assessed;
  const D = flock(down, 20, 640, 250, 545, 1), S = flock(flat, 420, 985, 120, 250, 50), U = flock(up, 660, 985, 12, 100, 90);
  const now = data.current.assessed;
  const PC: Record<string, string> = { High: "#ea580c", Moderate: "#f8b48a", Low: "#2360d8" };
  const pd = pr.flatMap((c) => Array(c.count).fill(c.label) as string[]);
  return (
    <Grid>
      <Panel
        className="lg:col-span-12"
        headClass="max-w-[30ch]"
        theme={T.sky}
        title={`${down} of ${total} bird species have been falling for a generation`}
        deck="Every bird here is one species with enough data for a long term trend. Those that declined are flying down, those that held are level and those that grew are climbing."
        source={SRC}
        note={`The long term covers more than 25 years. It could be judged for only ${total} of the ${data.speciesAssessed} species assessed.`}
      >
        <Keys className="mb-2" items={[{ c: FALL, t: <>Declined <b className="font-semibold">{down}</b></> }, { c: STEADY, t: <>Stable <b className="font-semibold">{flat}</b></> }, { c: RISE, t: <>Increased <b className="font-semibold">{up}</b></> }]} />
        <div>
          <svg viewBox="0 0 1000 560" className="w-full h-auto" role="img" aria-label={`${down} declined, ${flat} stable, ${up} increased`}>
            <g fill={FALL} data-tip={`${fmt((down / total) * 100, 0)}%|Declined over the long term|${down} of ${total} species`}>{D.map(([x, y], i) => <path key={i} d={BIRD} transform={`translate(${x} ${y}) rotate(${r2(28 + rnd(i) * 22)}) scale(.98)`} />)}</g>
            <g fill={STEADY} data-tip={`${fmt((flat / total) * 100, 0)}%|Stable|${flat} of ${total} species`}>{S.map(([x, y], i) => <path key={i} d={BIRD} transform={`translate(${x} ${y}) rotate(${r2(rnd(i) * 8 - 4)}) scale(.98)`} />)}</g>
            <g fill={RISE} data-tip={`${fmt((up / total) * 100, 0)}%|Increased|${up} of ${total} species`}>{U.map(([x, y], i) => <path key={i} d={BIRD} transform={`translate(${x} ${y}) rotate(${r2(-18 - rnd(i) * 18)}) scale(.98)`} />)}</g>
            <text x="985" y="520" textAnchor="end" fontSize="150" fill="#12263f" style={{ fontFamily: "var(--font-playfair)" }}>{fmt((down / total) * 100, 0)}%</text>
            <text x="985" y="550" textAnchor="end" fontSize="19" fill="#12263f" className="hidden sm:block">declined over the long term</text>
          </svg>
        </div>
      </Panel>

      <Panel
        className="lg:col-span-5"
        theme={T.lime}
        title={`${nOf(cur, "Declined")} species are still losing ground`}
        deck={`Trend each year since 2015 for the ${now} species that could be judged.`}
        source={SRC}
        note="This period is shorter than the long term one, so the two do not compare directly."
      >
        <div className="flex flex-col gap-1.5 h-[330px]">
          {cur.slice().reverse().map((c) => {
            const k = { Declined: ["#a63c05", "#ffffff"], Stable: ["#ffffff", "#12263f"], Increased: ["#12263f", "#ffffff"] }[c.label] as string[];
            return (
              <div key={c.label} className="rounded-[6px] px-4 flex items-center justify-between gap-3 min-h-[44px]" style={{ flexGrow: c.count, flexBasis: 0, background: k[0], color: k[1] }} data-tip={`${fmt((c.count / now) * 100, 0)}%|${c.label}|${c.count} of ${now} species`}>
                <Name>{c.label}</Name><span className="font-playfair text-[34px] leading-none">{c.count}</span>
              </div>
            );
          })}
        </div>
      </Panel>

      <Panel
        className="lg:col-span-7"
        theme={T.storm}
        title={`${nOf(pr, "High")} of ${data.speciesAssessed} species need help first`}
        deck="Each dot is one of the species assessed, sorted by conservation priority for India."
        source={SRC}
        note="The report finds that many common and widespread species are of high priority."
      >
        <svg viewBox="0 0 492 212" className="w-full h-auto" role="img" aria-label={pr.map((c) => `${c.label} ${c.count}`).join(", ")}>
          {pd.map((l, i) => <circle key={i} cx={r2(5 + Math.floor(i / 21) * 10.7)} cy={5 + (i % 21) * 10} r={4.2} fill={PC[l]} data-tip={`${pr.find((c) => c.label === l)!.count}|${l} priority species`} />)}
        </svg>
        <div className="flex gap-9 mt-6">{pr.map((c) => <div key={c.label}><Mid c={c.label === "Low" ? "#9dbbf2" : PC[c.label]}>{c.count}</Mid><Name>{c.label}</Name></div>)}</div>
      </Panel>

      <Panel
        className="lg:col-span-12"
        headClass="max-w-[34ch]"
        theme={T.coral}
        title="Grassland, migratory and Arctic birds have lost the most"
        deck="Reported fall in numbers by group. The pale area is what has gone."
        source="Factly review of SoIB 2023. The report states these shares loosely, so they are shown as written."
      >
        <div className="grid sm:grid-cols-3 gap-8">
          {data.groupDeclines.map((g) => {
            const v = +g.decline.replace(/\D/g, "");
            return (
              <div key={g.group} data-tip={`${g.decline}|${g.group}`}>
                <div className="relative h-[130px] rounded-[8px] overflow-hidden bg-[#12263f]"><span className="absolute inset-y-0 right-0 bg-[#153f96]" style={{ width: `${v}%` }} /><svg viewBox="-14 -4 28 16" className="absolute left-5 top-1/2 -translate-y-1/2 w-12" aria-hidden><path d={BIRD} fill={v > 70 ? "#0b8f63" : "#ffffff"} /></svg></div>
                <p className="font-playfair text-[32px] leading-[36px] mt-3">{g.decline}</p>
                <Name>{g.group}</Name>
              </div>
            );
          })}
        </div>
      </Panel>

      <div className="lg:col-span-12 pt-4">
        <Numbers
          note={`These are SoIB 2023 counts. ${data.newerEditionNote}`}
          columns={["Measure", "Category", "Species", "Share"]}
          rows={([["Long term trend", data.longTerm], ["Current trend", data.current], ["Priority", data.priority]] as const).flatMap(([l, g]) => g.categories.map((c) => [l, c.label, c.count, `${fmt((c.count / g.assessed) * 100, 0)}% of ${g.assessed}`]))}
        />
      </div>
    </Grid>
  );
}
