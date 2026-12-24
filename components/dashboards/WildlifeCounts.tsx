import data from "@/data/wildlife-counts.json";
import Panel from "@/components/stage/Panel";
import { T } from "@/components/stage/themes";
import { At, Big, Field, Grid, Name, Numbers, Plot, Small, Stroke, area, fmt, line, scale } from "@/components/stage/kit";

const PAW = "M10 9c3.6 0 6.6 3.4 6.6 6.4 0 2.5-1.9 3.6-3.7 3.6-1.2 0-1.8-.5-2.9-.5s-1.7.5-2.9.5c-1.8 0-3.7-1.1-3.7-3.6C3.4 12.4 6.4 9 10 9ZM2.6 6.2c1.2-.3 2.4.7 2.8 2.1.4 1.5-.3 2.9-1.5 3.2S1.5 10.800 1.100 9.400c-.4-1.500.3-2.900 1.500-3.200ZM7.200 1.500c1.300-.1 2.300 1.300 2.300 3S8.600 7.700 7.300 7.700 5 6.300 5 4.600s.900-3.100 2.200-3.100ZM12.800 1.500c1.300 0 2.200 1.400 2.200 3.100s-1 3.100-2.300 3.100-2.200-1.500-2.200-3.200 1-3.100 2.300-3ZM17.400 6.200c1.200.3 1.900 1.700 1.500 3.200s-1.600 2.400-2.800 2.100-1.900-1.700-1.500-3.200 1.600-2.400 2.800-2.100Z";
const COL = ["#d6f36a", "#ffb238", "#ffe39a", "#8adcf0", "#ff7a5c", "#f0cdf2", "#ffd23f", "#ffffff", "#ff9eb1", "#5ee0a0"];
const S = [...data.species].sort((a, b) => b.count - a.count);
const el = data.elephants;
const SRC = "NTCA, Wildlife Institute of India, Gujarat Forest Department and other official releases.";
const yr = (y: string) => (y === "Not stated" ? "Survey year not stated" : `Counted in ${y}`);

export default function WildlifeCounts() {
  const W = data.wildAss;
  const x = scale(1976, 2024, 2, 90), y = scale(0, 8000, 100, 4);
  const pts = W.map((w) => [x(w.year), y(w.count)] as [number, number]);
  const named = el.states.reduce((a, s) => a + s.count, 0);
  const herd = [...el.states.map((s) => ({ n: s.state, c: s.count })), { n: "All other states", c: el.total - named }];
  const HC = ["#0c3b2e", "#1438c8", "#a51c30", "#6a2be0", "#d9480f", "#ffffff"];
  const r = scale(16000, 30000, 0, 100);
  return (
    <Grid>
      <Panel
        className="lg:col-span-12"
        headClass="max-w-[30ch]"
        theme={T.forest}
        title={`${fmt(S[0].count)} elephants and ${S[S.length - 1].count} cheetahs`}
        deck="One paw print stands for 100 animals. Species with fewer than 100 get a single faint print."
        source={SRC}
        note="Surveys differ by year and method. Some use camera traps, some direct counts and some dung counts, so the numbers are not strictly comparable. Lions are counted in Gujarat only and rhinos in Assam only."
      >
        <div className="grid sm:grid-cols-2 gap-x-12 gap-y-9">
          {S.map((s, i) => {
            const n = Math.max(1, Math.round(s.count / 100));
            return (
              <div key={s.name} className={i < 2 ? "sm:col-span-2" : ""} data-tip={`${fmt(s.count)}|${s.name}|${yr(s.year)}${s.note ? `|${s.note}` : ""}`}>
                <div className="flex items-baseline gap-3 mb-2">
                  <span className="font-playfair text-[38px] leading-[38px]" style={{ color: COL[i] }}>{fmt(s.count)}</span>
                  <Name>{s.name === "Indian wild ass" ? "Indian wild asses" : s.name.endsWith("s") ? s.name : `${s.name}s`}</Name>
                </div>
                <div className="flex flex-wrap gap-[3px]">
                  {Array.from({ length: n }, (_, k) => <svg key={k} viewBox="0 0 20 20" className="w-[13px] h-[13px] sm:w-[17px] sm:h-[17px]" aria-hidden><path d={PAW} fill={COL[i]} opacity={s.count < 100 ? 0.55 : 1} /></svg>)}
                </div>
                <Small className="mt-2" c="#c2e6d3">{yr(s.year)}</Small>
              </div>
            );
          })}
        </div>
      </Panel>

      <Panel
        className="lg:col-span-5"
        theme={T.mint}
        title={`${el.states[0].state} has the most elephants`}
        deck={`Each paw print is 100 elephants. Five states hold ${fmt((named / el.total) * 100, 0)}% of the herd.`}
        source={`Elephant count released in ${el.released}.`}
      >
        <Field
          n={Math.round(el.total / 100)} cols={16} d={PAW} gw={20} gh={20} pad={1.16}
          label={herd.map((h) => `${h.n} ${h.c}`).join(", ")}
          fill={(i) => { let a = 0; for (let k = 0; k < herd.length; k++) { a += herd[k].c / 100; if (i + 0.5 < a) return HC[k]; } return HC[5]; }}
          tip={(i) => { let a = 0; for (const h of herd) { a += h.c / 100; if (i + 0.5 < a) return `${fmt(h.c)}|Elephants|${h.n}`; } return ""; }}
        />
        <ul className="grid grid-cols-2 gap-x-5 gap-y-3 mt-6">
          {herd.map((h, i) => <li key={h.n} className="flex gap-2.5 items-start"><span className="w-3.5 h-3.5 rounded-full mt-[3px] shrink-0" style={{ background: HC[i] }} /><span><Name>{h.n}</Name><Small>{fmt(h.c)}</Small></span></li>)}
        </ul>
      </Panel>

      <Panel
        className="lg:col-span-7"
        theme={T.sand}
        title={`The wild ass came back from ${W[0].count} to ${fmt(W[W.length - 1].count)}`}
        headClass="max-w-[26ch]"
        deck={`Indian wild asses counted from ${W[0].year} to ${W[W.length - 1].year}. The animal lives wild on the salt flats of Gujarat.`}
        source="Survey counts of the Indian wild ass."
        note="Seven survey years are available. The gaps between them are uneven."
      >
        <Plot
          className="h-[300px] sm:h-[420px] mb-8"
          label={`Wild ass counts: ${W.map((w) => `${w.year} ${w.count}`).join(", ")}`}
          svg={<><path d={area(pts)} fill="#ff7a2f" /><Stroke d={line(pts)} c="#3a2406" w={3} /></>}
        >
          {W.map((w, i) => (
            <At key={w.year} x={x(w.year)} y={y(w.count)} className="w-4 h-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3a2406] ring-[3px] ring-[#ffe6a8]" tip={`${fmt(w.count)}|Wild asses in ${w.year}`} >
              <span className={`absolute left-1/2 -translate-x-1/2 -top-[34px] font-playfair whitespace-nowrap ${i === W.length - 1 ? "text-[34px] -top-[46px]" : "text-[20px]"} ${i === 2 ? "hidden sm:inline" : ""}`}>{fmt(w.count)}</span>
            </At>
          ))}
          {W.map((w, i) => <At key={w.year} x={x(w.year)} y={100} className={`-translate-x-1/2 pt-2 font-plex text-[13px] ${i === 5 ? "hidden sm:block" : ""}`}>{w.year}</At>)}
        </Plot>
      </Panel>

      <Panel
        className="lg:col-span-12"
        headClass="max-w-[34ch]"
        theme={T.plum}
        title="No survey counts every animal. The elephant figure is a range"
        deck={`The ${el.released} estimate runs from ${fmt(el.low)} to ${fmt(el.high)}. The ${el.earlier.year} count was ${fmt(el.earlier.count)}.`}
        source={`Elephant count released in ${el.released}.`}
        note="The two counts used different methods, so the fall between them is not a like for like change. The scale starts at 16,000."
      >
        <div className="grid lg:grid-cols-[260px_minmax(0,1fr)] gap-8 items-center">
          <div><Big c="#ffb238" className="!text-[96px] !leading-[84px]">{fmt(el.total)}</Big><Name className="mt-2">best estimate</Name></div>
          <div className="relative h-[170px]">
            <span className="absolute top-[62px] h-[46px] rounded-full bg-[#ff8fc0]" style={{ left: `${r(el.low)}%`, width: `${r(el.high) - r(el.low)}%` }} data-tip={`${fmt(el.low)} to ${fmt(el.high)}|Range of the estimate`} />
            <span className="absolute top-[50px] w-[6px] h-[70px] rounded-full bg-[#ffb238] -translate-x-1/2" style={{ left: `${r(el.total)}%` }} />
            <span className="absolute top-[50px] w-[6px] h-[70px] rounded-full bg-[#8adcf0] -translate-x-1/2" style={{ left: `${r(el.earlier.count)}%` }} />
            <span className="absolute top-[14px] -translate-x-1/2 font-plex text-[15px]" style={{ left: `${r(el.total)}%` }}>Estimate</span>
            <span className="absolute top-[14px] -translate-x-1/2 font-plex text-[15px] whitespace-nowrap" style={{ left: `${r(el.earlier.count)}%` }}>{el.earlier.year}</span>
            <span className="absolute top-[126px] -translate-x-1/2 font-playfair text-[24px]" style={{ left: `${r(el.low)}%` }}>{fmt(el.low)}</span>
            <span className="absolute top-[126px] -translate-x-full font-playfair text-[24px]" style={{ left: `${r(el.high)}%` }}>{fmt(el.high)}</span>
          </div>
        </div>
      </Panel>

      <div className="lg:col-span-12 pt-4">
        <Numbers columns={["Species", "Count", "Survey year", "Counted by"]} note="Where the survey year or the body is not stated, it was not part of the figures used here." rows={S.map((s) => [s.name, s.count, s.year, s.body])} />
      </div>
    </Grid>
  );
}
