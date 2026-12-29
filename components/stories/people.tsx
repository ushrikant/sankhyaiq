import pyramid from "@/data/india-population-pyramid.json";
import { T } from "@/components/stage/themes";
import { Field, Keys, Mid, Name, PERSON, Small, fmt, r2 } from "@/components/stage/kit";
import StoryPanel from "./StoryPanel";

const TUS = "Time Use Survey 2024, National Statistics Office, MoSPI.";
const hm = (m: number) => `${Math.floor(m / 60)} h ${m % 60} min`;
// A clock face. The slice is the time spent, on a twelve hour dial.
function Clock({ min, c }: { min: number; c: string }) {
  const a = (min / 720) * Math.PI * 2 - Math.PI / 2, big = min > 360 ? 1 : 0;
  return (
    <svg viewBox="-56 -56 112 112" className="w-full max-w-[190px] h-auto" aria-hidden>
      <circle r="54" fill="#12263f" /><circle r="48" fill="#c9d3df" />
      <path d={`M0 0V-46A46 46 0 ${big} 1 ${r2(Math.cos(a) * 46)} ${r2(Math.sin(a) * 46)}Z`} fill={c} />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x="-1" y="-46" width="2" height={i % 3 ? 5 : 9} fill="#12263f" transform={`rotate(${i * 30})`} />)}
      <circle r="4" fill="#12263f" />
    </svg>
  );
}
export function Housework() {
  const G: [string, number, number, string][] = [["Women", 92.9, 305, "#ea580c"], ["Men", 30.4, 86, "#2360d8"]];
  return (
    <StoryPanel theme={T.coral} title="93 in 100 women did housework that day. 30 in 100 men did" deck="Unpaid domestic work among people aged 15 to 59. The clock shows the average time spent by those who did it." source={TUS}>
      <div className="grid sm:grid-cols-2 gap-x-12 gap-y-10">
        {G.map(([n, p, m, c]) => (
          <div key={n}>
            <Field n={100} cols={20} d={PERSON} gw={20} gh={34} pad={1.2} label={`${p}% of ${n.toLowerCase()} did housework`} fill={(i) => (i < Math.round(p) ? c : "#f8b48a")} tip={(i) => (i < Math.round(p) ? `${fmt(p, 1)}%|${n} who did housework` : `${fmt(100 - p, 1)}%|${n} who did none`)} />
            <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-5 items-center mt-6">
              <Clock min={m} c={c} />
              <div><Mid>{fmt(p, 1)}%</Mid><Name>of {n.toLowerCase()} did it</Name><Mid className="mt-4 !text-[34px]">{hm(m)}</Mid><Name>for those who did</Name></div>
            </div>
          </div>
        ))}
      </div>
    </StoryPanel>
  );
}
const ACT: [string, number, number, number, number][] = [["Paid work and related", 75, 480, 25, 344], ["Unpaid housework", 30.4, 86, 92.9, 305], ["Care of family at home", 21.4, 74, 41, 140], ["Leisure, media and sport", 94.6, 156, 89.2, 145], ["Learning", 13, 422, 11.2, 412], ["Self care and sleep", 100, 690, 100, 686]];
export function DaySeesaw() {
  return (
    <StoryPanel theme={T.sky} title="Women carry the home. Men carry the paid work" deck="Average minutes a day for each activity, by those who did it, ages 15 to 59. The percentage is the share of men or women who did it at all." source={TUS}>
      <div className="grid grid-cols-2 gap-1 mb-4"><Name className="text-right pr-3">Men</Name><Name className="pl-3">Women</Name></div>
      <ul className="space-y-5">
        {ACT.map(([n, mp, mm, wp, wm]) => (
          <li key={n}>
            <Name className="text-center mb-1.5">{n}</Name>
            <div className="grid grid-cols-2 gap-1">
              {([[mm, mp, "#2360d8", true, "Men"], [wm, wp, "#ea580c", false, "Women"]] as [number, number, string, boolean, string][]).map(([m, p, c, left, who]) => (
                <div key={who} className={`flex items-center gap-2.5 ${left ? "flex-row-reverse" : ""}`} data-tip={`${m} minutes|${who}, ${n.toLowerCase()}|${fmt(p, 1)}% did it`}>
                  <span className={`h-11 shrink-0 ${left ? "rounded-l-full" : "rounded-r-full"}`} style={{ width: `${(m / 690) * 68}%`, background: c, opacity: 1 }} />
                  <span className={left ? "text-right" : ""}><span className="font-playfair text-[24px] leading-none block">{m}</span><Small>{fmt(p, p % 1 ? 1 : 0)}%</Small></span>
                </div>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </StoryPanel>
  );
}
export function AgeTower() {
  const rows = [...pyramid].reverse();
  const max = Math.max(...pyramid.flatMap((r) => [r.m2024, r.f2024, r.m2050, r.f2050]));
  return (
    <StoryPanel theme={T.sand} title="A young country today, a middle aged one by 2050" deck="Millions of people in each age band. Solid bars show 2024. Dark markers show where the UN expects each band to be in 2050." source="UN World Population Prospects 2024, medium variant.">
      <Keys className="mb-6" items={[{ c: "#2360d8", t: "Men, 2024" }, { c: "#ea580c", t: "Women, 2024" }, { c: "#12263f", t: "2050 projection" }]} />
      <div className="space-y-[3px]">
        {rows.map((r) => (
          <div key={r.age} className="grid grid-cols-[minmax(0,1fr)_66px_minmax(0,1fr)] items-center h-[22px] sm:h-[26px]" data-tip={`Age ${r.age}|2024: men ${fmt(r.m2024, 1)} m, women ${fmt(r.f2024, 1)} m|2050: men ${fmt(r.m2050, 1)} m, women ${fmt(r.f2050, 1)} m`}>
            <span className="relative h-full"><span className="absolute inset-y-0 right-0 rounded-l-full bg-[#2360d8]" style={{ width: `${(r.m2024 / max) * 100}%` }} /><span className="absolute -inset-y-[2px] w-[4px] bg-[#12263f]" style={{ right: `calc(${(r.m2050 / max) * 100}% - 2px)` }} /></span>
            <span className="text-center font-plex text-[13px]">{r.age}</span>
            <span className="relative h-full"><span className="absolute inset-y-0 left-0 rounded-r-full bg-[#ea580c]" style={{ width: `${(r.f2024 / max) * 100}%` }} /><span className="absolute -inset-y-[2px] w-[4px] bg-[#12263f]" style={{ left: `calc(${(r.f2050 / max) * 100}% - 2px)` }} /></span>
          </div>
        ))}
      </div>
      <Small className="mt-4">The widest bar is {fmt(max, 1)} million people.</Small>
    </StoryPanel>
  );
}
