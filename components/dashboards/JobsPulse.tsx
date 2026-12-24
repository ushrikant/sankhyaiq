import data from "@/data/jobs-pulse.json";
import Panel from "@/components/stage/Panel";
import { T } from "@/components/stage/themes";
import { At, Bands, Big, Field, Grid, Keys, Mid, Name, Numbers, PERSON, Plot, Small, Stroke, area, fmt, line, mLong, mShort, scale } from "@/components/stage/kit";

const M = data.months;
const n = M.length;
const now = M[n - 1];
const ago = M[n - 13];
const p1 = (v: number) => `${fmt(v, 1)}%`;
const SRC = "PIB and MoSPI, Periodic Labour Force Survey monthly bulletins, current weekly status, ages 15 and above.";
const LATE = `${mLong(now.m)} comes from press reports of the release.`;
const working = Math.round(now.wpr);
const inForce = Math.round(now.lfpr);
const women = Math.round(now.lfpr_female);
const x = scale(0, n - 1, 3, 97);
type K = Exclude<keyof (typeof M)[number], "m">;

const Months = ({ every = 4, at = x }: { every?: number; at?: (v: number) => number }) => (
  <>
    {M.map((m, i) => (i % every === 0 ? <At key={m.m} x={at(i)} y={100} className={`${i ? "-translate-x-1/2" : ""} ${i === every ? "hidden sm:block" : ""} pt-2 font-plex text-[13px] whitespace-nowrap`}>{mShort(m.m)}</At> : null))}
  </>
);

const gx = scale(0, n - 1, 1, 86);
function Gap({ a, b, ca, cb, na, nb, lo, hi, ink, label }: { a: K; b: K; ca: string; cb: string; na: string; nb: string; lo: number; hi: number; ink: string; label: string }) {
  const y = scale(lo, hi, 96, 4);
  const pa = M.map((m, i) => [gx(i), y(m[a])] as [number, number]);
  const pb = M.map((m, i) => [gx(i), y(m[b])] as [number, number]);
  let ea = pa[n - 1][1], eb = pb[n - 1][1];
  if (eb - ea < 12) { const c = (ea + eb) / 2; ea = c - 6; eb = c + 6; }
  return (
    <>
    <Keys className="mb-5" items={[{ c: ca, t: na }, { c: cb, t: nb }]} />
    <Plot
      className="h-[260px] sm:h-[360px] mb-8"
      label={label}
      svg={
        <>
          <path d={`${line(pa)}${line([...pb].reverse()).replace("M", "L")}Z`} fill={ink} fillOpacity={0.14} />
          {pa.map((p, i) => <path key={i} d={`M${p[0]} ${p[1]}V${pb[i][1]}`} stroke={ink} strokeOpacity={0.35} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />)}
          <Stroke d={line(pa)} c={ca} w={5} />
          <Stroke d={line(pb)} c={cb} w={5} />
        </>
      }
    >
      <At x={88} y={ea} className="-translate-y-1/2 font-playfair text-[24px] sm:text-[32px] leading-[30px]">{p1(now[a])}</At>
      <At x={88} y={eb} className="-translate-y-1/2 font-playfair text-[24px] sm:text-[32px] leading-[30px]">{p1(now[b])}</At>
      <Bands colour={ink} items={M.map((m, i) => ({ x: gx(i), tip: `${mLong(m.m)}|${na} ${p1(m[a])}|${nb} ${p1(m[b])}` }))} />
      <Months at={gx} />
    </Plot>
    </>
  );
}

export default function JobsPulse() {
  const yW = scale(32, 36, 92, 8);
  const w = M.map((m, i) => [x(i), yW(m.lfpr_female)] as [number, number]);
  const lowest = M.reduce((a, b) => (b.lfpr < a.lfpr ? b : a));
  return (
    <Grid>
      <Panel
        className="lg:col-span-12"
        headClass="max-w-[34ch]"
        theme={T.forest}
        title={`Of every 100 Indians aged 15 and above, ${working} are at work and ${inForce - working} are looking`}
        deck={`${mLong(now.m)}. One figure stands for one person in a hundred. Everyone else is outside the labour force: studying, running a home, retired or not seeking work.`}
        source={SRC}
        note={`${LATE} Shares are rounded to whole people. The rates are ${p1(now.wpr)} at work and ${p1(now.lfpr)} in the labour force.`}
      >
        <div className="grid lg:grid-cols-[minmax(0,1fr)_250px] gap-8">
          <div>
            <Field n={100} cols={25} d={PERSON} gw={20} gh={34} pad={1.25} className="w-full h-auto hidden sm:block" label={`${working} working, ${inForce - working} looking for work, ${100 - inForce} outside the labour force`} fill={(i) => (i < working ? "#d6f36a" : i < inForce ? "#ff7a5c" : "#2e6c57")} tip={(i) => (i < working ? `${working} in 100|At work` : i < inForce ? `${inForce - working} in 100|Looking for work` : `${100 - inForce} in 100|Outside the labour force`)} />
            <Field n={100} cols={10} d={PERSON} gw={20} gh={34} pad={1.2} className="w-full h-auto sm:hidden" label={`${working} working, ${inForce - working} looking for work, ${100 - inForce} outside the labour force`} fill={(i) => (i < working ? "#d6f36a" : i < inForce ? "#ff7a5c" : "#2e6c57")} />
            <Keys className="mt-6" items={[{ c: "#d6f36a", t: `${working} at work` }, { c: "#ff7a5c", t: `${inForce - working} looking for work` }, { c: "#2e6c57", t: `${100 - inForce} outside the labour force` }]} />
          </div>
          <div>
            <Big c="#ff7a5c" className="!text-[96px] !leading-[84px]">{p1(now.ur)}</Big>
            <p className="font-playfair text-[26px] leading-[29px] mt-3">unemployment rate</p>
            <p className="font-plex text-[15px] leading-[23px] mt-2 text-[#c2e6d3]">The rate is the share of the labour force without work. It was {p1(ago.ur)} in {mLong(ago.m)}.</p>
          </div>
        </div>
      </Panel>

      <Panel
        className="lg:col-span-7"
        theme={T.marigold}
        title="Urban joblessness stays above rural"
        deck="Unemployment rate by month. The shaded gap is the difference between town and village."
        source={SRC}
        note={`${LATE} The scale starts at 3%.`}
      >
        <Gap a="ur_urban" b="ur_rural" ca="#e8263c" cb="#1438c8" na="Urban" nb="Rural" lo={3} hi={8} ink="#1a1550" label="Urban and rural unemployment by month" />
      </Panel>

      <Panel
        className="lg:col-span-5"
        theme={T.lilac}
        title={`${women} in 100 women are in the labour force`}
        deck={`Up from ${p1(ago.lfpr_female)} in ${mLong(ago.m)}. The overall figure for men and women is ${p1(now.lfpr)}.`}
        source={SRC}
        note={LATE}
      >
        <Field n={100} cols={20} d={PERSON} gw={20} gh={34} pad={1.18} label={`${women} of 100 women in the labour force`} fill={(i) => (i < women ? "#6a2be0" : "#ffffff")} tip={(i) => (i < women ? `${women} in 100|Women in the labour force` : `${100 - women} in 100|Women outside it`)} />
        <Plot
          className="h-[130px] mt-7 mb-7"
          label="Female participation by month"
          svg={<><path d={area(w)} fill="#6a2be0" fillOpacity={0.22} /><Stroke d={line(w)} c="#6a2be0" w={4} /></>}
        >
          <Bands colour="#2a1260" items={M.map((m, i) => ({ x: x(i), tip: `${p1(m.lfpr_female)}|${mLong(m.m)}|Women in the labour force` }))} />
          <Months />
        </Plot>
        <Small c="#4b3683">Monthly rate. The scale runs from 32 to 36%.</Small>
      </Panel>

      <Panel
        className="lg:col-span-5"
        theme={T.brick}
        title={`Participation dipped to ${p1(lowest.lfpr)}, then came back`}
        deck={`Share of people aged 15 and above who work or seek work. The low point was ${mLong(lowest.m)}.`}
        source={SRC}
        note={LATE}
      >
        <div className="flex items-end gap-[3px] h-[230px]">
          {M.map((m) => {
            const h = ((m.lfpr - 52) / 5) * 100;
            const c = m === lowest ? "#ffd23f" : m === now ? "#ffffff" : "#e8737c";
            return <div key={m.m} className="flex-1 h-full flex items-end" data-tip={`${p1(m.lfpr)}|${mLong(m.m)}|In the labour force`}><span className="block w-full rounded-t-full" style={{ height: `${h}%`, background: c }} /></div>;
          })}
        </div>
        <div className="flex justify-between font-plex text-[13px] mt-2"><span>{mShort(M[0].m)}</span><span>{mShort(now.m)}</span></div>
        <div className="grid grid-cols-3 gap-4 mt-6">
          {([["lfpr", "All"], ["lfpr_rural", "Rural"], ["lfpr_urban", "Urban"]] as [K, string][]).map(([k, l]) => <div key={k}><Mid className="!text-[34px]">{p1(now[k])}</Mid><Name>{l}</Name></div>)}
        </div>
        <Small className="mt-4" c="#ffdbd9">Bars start at 52%, not at zero.</Small>
      </Panel>

      <Panel
        className="lg:col-span-7"
        theme={T.lagoon}
        title="Women find work harder to get in most months"
        deck="Unemployment rate among women and men in the labour force."
        source={SRC}
        note={`${LATE} The male and female rates for that month appear in one report only. The scale starts at 4%.`}
      >
        <Gap a="ur_female" b="ur_male" ca="#6a2be0" cb="#0d2f45" na="Women" nb="Men" lo={4} hi={6.4} ink="#0d2f45" label="Female and male unemployment by month" />
      </Panel>

      <div className="lg:col-span-12 pt-4">
        <Numbers
          note="All figures are percentages of persons aged 15 years and above. Earlier months may be revised in later bulletins."
          columns={["Month", "Unemployment", "Rural", "Urban", "Men", "Women", "Participation", "Rural part.", "Urban part.", "Female part.", "Worker ratio"]}
          rows={[...M].reverse().map((m) => [mLong(m.m), ...(["ur", "ur_rural", "ur_urban", "ur_male", "ur_female", "lfpr", "lfpr_rural", "lfpr_urban", "lfpr_female", "wpr"] as K[]).map((k) => p1(m[k]))])}
        />
      </div>
    </Grid>
  );
}
