import sleepData from "@/data/mammal-sleep.json";
import { T } from "@/components/stage/themes";
import { At, Mid, Name, Plot, Small, fmt, r2, rnd, scale } from "@/components/stage/kit";
import StoryPanel from "./StoryPanel";

const NTCA = "NTCA and Wildlife Institute of India, Status of Tigers 2022.";
const TIGERS: [number, number][] = [[2006, 1411], [2010, 1706], [2014, 2226], [2018, 2967], [2022, 3682]];

// Each hand cut stripe is 100 tigers.
const stripe = (k: number, seed: number) => {
  const a = rnd(k * 3 + seed) * 10, b = rnd(k * 5 + seed) * 8, left = k % 2 === 0;
  return left ? `M0 ${2 + a * 0.2}C30 ${-1 + b * 0.4} 55 ${6 + a * 0.3} ${80 + a} ${7 + b * 0.2}C55 ${12 + b * 0.2} 28 ${11 + a * 0.2} 0 ${11}Z` : `M100 ${2 + b * 0.2}C70 ${0 + a * 0.4} 45 ${6 + b * 0.3} ${20 - a} ${7 + a * 0.2}C45 ${12 + a * 0.2} 72 ${11 + b * 0.2} 100 ${11}Z`;
};
export function TigerStripeChart({ className = "h-[330px] sm:h-[430px]" }: { className?: string }) {
  return (
    <div className="grid grid-cols-5 gap-2 sm:gap-5">
      {TIGERS.map(([y, v], c) => {
        const n = Math.round(v / 100);
        return (
          <div key={y} data-tip={`${fmt(v)}|Wild tigers in India, ${y}`}>
            <div className={`${className} flex flex-col justify-end`}>
              <p className="font-playfair text-center text-[24px] sm:text-[40px] leading-none pb-2">{fmt(v)}</p>
              <svg viewBox={`0 0 100 ${n * 12}`} preserveAspectRatio="none" className="w-full rounded-t-[8px]" style={{ height: `${(v / 3682) * 86}%`, background: "#ff7a2f" }} aria-hidden>
                {Array.from({ length: n }, (_, k) => <path key={k} d={stripe(k, c * 11)} transform={`translate(0 ${k * 12})`} fill="#1d0a05" />)}
              </svg>
            </div>
            <Name className="text-center mt-2">{y}</Name>
          </div>
        );
      })}
    </div>
  );
}
export function TigerStripes() {
  return (
    <StoryPanel theme={T.sand} title="India has more than doubled its tigers since 2006" deck="Average estimate from each national survey. Every stripe is about 100 tigers." source={NTCA} note="The 2026 survey is under way. National results are expected in 2027.">
      <TigerStripeChart />
    </StoryPanel>
  );
}

const STATES: [string, number][] = [["Madhya Pradesh", 785], ["Karnataka", 563], ["Uttarakhand", 560], ["Maharashtra", 444], ["Tamil Nadu", 306], ["Assam", 227], ["Kerala", 213], ["Uttar Pradesh", 205], ["Sundarbans, West Bengal", 101], ["Rajasthan", 88], ["Andhra Pradesh", 63], ["Bihar", 54]];
export function TigerStates() {
  return (
    <StoryPanel theme={T.forest} title="Four states hold close to two thirds of the tigers" deck="Tigers by state in 2022. States with 50 or more." source={NTCA}>
      <ul className="space-y-1.5">
        {STATES.map(([n, v], i) => (
          <li key={n} className="grid grid-cols-[104px_minmax(0,1fr)] sm:grid-cols-[190px_minmax(0,1fr)] items-center gap-3" data-tip={`${v}|Tigers in ${n}`}>
            <Name className="text-right">{n}</Name>
            <span className="flex items-center gap-2.5">
              <svg viewBox="0 0 100 20" preserveAspectRatio="none" className="h-8 sm:h-9 shrink-0" style={{ width: `${(v / 785) * 82}%` }} aria-hidden><path d="M0 3C22 0 46 9 100 10 52 13 24 20 0 17Z" fill={i < 4 ? "#ff8a3d" : "#d6f36a"} /></svg>
              <span className="font-playfair text-[24px] leading-none">{v}</span>
            </span>
          </li>
        ))}
      </ul>
    </StoryPanel>
  );
}

const LIONS: [number, number][] = [[2005, 359], [2010, 411], [2015, 523], [2020, 674], [2025, 891]];
export function LionManes() {
  return (
    <StoryPanel theme={T.coral} title="Gujarat's lions have grown a fuller mane" deck="Asiatic lions in Gujarat at each count. Every tuft in the mane is about 15 lions." source="Gujarat Forest Department. 16th Lion Population Estimation, Global Ecology and Conservation (2025).">
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-x-4 gap-y-7">
        {LIONS.map(([y, v]) => {
          const n = Math.round(v / 15);
          return (
            <div key={y} className="text-center" data-tip={`${v}|Asiatic lions, ${y}`}>
              <svg viewBox="-60 -60 120 120" className="w-full h-auto" aria-hidden>
                {Array.from({ length: n }, (_, k) => <path key={k} d="M-3.200 -24C-4 -38 -1 -52 0 -57 1 -52 4 -38 3.200 -24Z" transform={`rotate(${r2((k / n) * 360)}) scale(1 ${k % 2 ? 0.86 : 1})`} fill={k % 2 ? "#3b0a18" : "#a51c30"} />)}
                <circle cx="-19" cy="-19" r="7" fill="#ffc46b" /><circle cx="19" cy="-19" r="7" fill="#ffc46b" />
                <circle r="26" fill="#ffc46b" />
                <circle cx="-9" cy="-5" r="2.600" fill="#3b0a18" /><circle cx="9" cy="-5" r="2.600" fill="#3b0a18" />
                <path d="M-5 5h10l-5 6ZM0 11v4M0 15q-5 5-9 1M0 15q5 5 9 1" fill="#3b0a18" stroke="#3b0a18" strokeWidth="1.600" strokeLinejoin="round" fillRule="evenodd" fillOpacity={1} strokeLinecap="round" />
              </svg>
              <Mid>{v}</Mid><Name>{y}</Name>
            </div>
          );
        })}
      </div>
    </StoryPanel>
  );
}

// Dots packed like the seeds of a sunflower, so area follows the count.
export function Sunflower({ n, c, size, label, dot = 0.86 }: { n: number; c: string; size: number; label: string; dot?: number }) {
  const R = Math.sqrt(n) + 0.8;
  return (
    <svg viewBox={`${-R} ${-R} ${R * 2} ${R * 2}`} style={{ width: size }} className="max-w-full h-auto mx-auto" role="img" aria-label={label}>
      {Array.from({ length: n }, (_, i) => { const a = i * 2.399963, r = Math.sqrt(i + 0.5); return <circle key={i} cx={r2(Math.cos(a) * r)} cy={r2(Math.sin(a) * r)} r={dot * 0.86} fill={c} />; })}
    </svg>
  );
}
const LEO: [string, number][] = [["Madhya Pradesh", 3907], ["Maharashtra", 1985], ["Karnataka", 1879], ["Tamil Nadu", 1070]];
export function LeopardSpots() {
  const spot = "M10 1c4 0 5 2 7 3l-3 3c-2-1-3-2-5-1.500C7 6 6 8 4 9L1 7c1-4 5-6 9-6ZM18 7c2 4 1 8-2 11l-3-2c2-2 3-5 2-7ZM2 10l3 2c0 3 2 4 5 4l0 3C5 20 1 16 2 10Zm8-1a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5Z";
  return (
    <StoryPanel theme={T.marigold} title="One state has more leopards than any two others" deck="Leopards in the four leading states, 2022. Each spot is about 50 leopards." source="Status of Leopards in India 2022, NTCA and WII.">
      <div className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
        {LEO.map(([n, v]) => (
          <div key={n} data-tip={`${fmt(v)}|Leopards in ${n}`}>
            <div className="flex items-baseline gap-3"><Mid>{fmt(v)}</Mid><Name>{n}</Name></div>
            <div className="flex flex-wrap gap-1 mt-2">{Array.from({ length: Math.round(v / 50) }, (_, k) => <svg key={k} viewBox="0 0 20 20" className="w-5 h-5 sm:w-[25px] sm:h-[25px]" style={{ transform: `rotate(${Math.round(rnd(k) * 360)}deg)` }} aria-hidden><path d={spot} fill={k % 3 ? "#1a0f05" : "#7a3208"} /></svg>)}</div>
          </div>
        ))}
      </div>
    </StoryPanel>
  );
}
const SNOW: [string, number][] = [["Ladakh", 477], ["Uttarakhand", 124], ["Himachal Pradesh", 51], ["Arunachal Pradesh", 36], ["Sikkim", 21], ["Jammu and Kashmir", 9]];
export function SnowLeopards() {
  return (
    <StoryPanel theme={T.ocean} title="Two in three snow leopards live in Ladakh" deck="Every flake is one snow leopard. There are 718." source="Status of Snow Leopards in India, MoEFCC and WII.">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-8">
        {SNOW.map(([n, v], i) => (
          <div key={n} className="text-center" data-tip={`${v}|Snow leopards in ${n}`}>
            <Sunflower n={v} c={["#ffffff", "#8adcf0", "#ffd23f", "#ff9eb1", "#5ee0a0", "#ffb238"][i]} size={Math.sqrt(v) * 11.6} label={`${n}: ${v}`} />
            <Mid className="mt-3">{v}</Mid><Name>{n}</Name>
          </div>
        ))}
      </div>
    </StoryPanel>
  );
}

const S = sleepData as [string, number, number, string][];
const LAB: Record<string, [number, number]> = { "Little brown bat": [20, -26], "Giant armadillo": [0, -26], Tiger: [0, -26], "Domestic cat": [0, -26], Human: [0, -26], Dog: [0, 12], Cow: [-22, -26], "Asian elephant": [0, -26], Giraffe: [0, 12], Horse: [0, 12], "Laboratory rat": [0, -26] };
export function SleepSky() {
  const lx = scale(-2.5, 4.1, 2, 97), x = (kg: number) => lx(Math.log10(kg)), y = scale(0, 21, 100, 0);
  return (
    <StoryPanel theme={T.space} title="Small animals sleep long. Big ones barely rest" deck="Each star is one of 83 mammals. Higher means more hours asleep in a day. Further right means heavier." source="Savage and West (2007), PNAS, via the msleep dataset." note="Body weight is on a log scale, so each step right is ten times heavier.">
      <Plot className="h-[420px] sm:h-[540px] mb-12" label="Hours of sleep against body weight for 83 mammals">
        {[5, 10, 15, 20].map((h) => <At key={h} x={0} y={y(h)} className="w-full border-t border-white/15 font-plex text-[13px] text-[#c3c8ec]"><span className="absolute -top-[20px] right-0">{h} hours</span></At>)}
        {S.map(([n, h, kg], i) => {
          const L = LAB[n], big = !!L;
          return (
            <At key={n} x={x(kg)} y={y(h)} className="-translate-x-1/2 -translate-y-1/2 w-6 h-6 grid place-items-center" tip={`${fmt(h, 1)} hours|${n}|${kg < 1 ? `${fmt(kg * 1000, 0)} g` : `${fmt(kg, kg < 10 ? 1 : 0)} kg`}`}>
              <svg viewBox="0 0 24 24" className={big ? "w-7 h-7" : "w-[15px] h-[15px]"} aria-hidden><path d="M12 0 14.500 9.500 24 12 14.500 14.500 12 24 9.500 14.500 0 12 9.500 9.500Z" fill={big ? "#ffd23f" : ["#8adcf0", "#ffffff", "#ff9eb1", "#5ee0a0"][i % 4]} /></svg>
              {L && <span className={`absolute left-1/2 -translate-x-1/2 font-plex text-[13px] font-semibold whitespace-nowrap pointer-events-none ${["Dog", "Laboratory rat", "Domestic cat", "Cow", "Horse", "Asian elephant"].includes(n) ? "hidden sm:block" : ""}`} style={{ top: L[1] < 0 ? -16 : 28, marginLeft: L[0] }}>{n}</span>}
            </At>
          );
        })}
        {[[-2, "10 g"], [0, "1 kg"], [2, "100 kg"], [4, "10 tonnes"]].map(([e, t]) => <At key={t} x={lx(e as number)} y={100} className="-translate-x-1/2 pt-3 font-plex text-[13px] whitespace-nowrap">{t}</At>)}
      </Plot>
    </StoryPanel>
  );
}
const NIGHT: [string, number][] = [["Little brown bat", 19.9], ["Big brown bat", 19.7], ["Tiger", 15.8], ["Domestic cat", 12.5], ["Dog", 10.1], ["Human", 8.0], ["Cow", 4.0], ["Asian elephant", 3.9], ["Horse", 2.9], ["Giraffe", 1.9]];
export function SleepClocks() {
  return (
    <StoryPanel theme={T.lilac} title="A bat is awake for four hours. A giraffe is awake for twenty two" deck="One day for each animal. The dark part is sleep." source="Savage and West (2007), via msleep.">
      <ul className="space-y-2.5">
        {NIGHT.map(([n, h]) => (
          <li key={n} className="grid grid-cols-[104px_minmax(0,1fr)] sm:grid-cols-[150px_minmax(0,1fr)] gap-3 items-center" data-tip={`${fmt(h, 1)} hours asleep|${n}|${fmt(24 - h, 1)} hours awake`}>
            <Name className="text-right">{n}</Name>
            <span className="flex h-10 rounded-full overflow-hidden bg-[#ffd23f]">
              <span className="bg-[#2a1260] flex items-center justify-end pr-1.5 rounded-full" style={{ width: `${(h / 24) * 100}%` }}><svg viewBox="0 0 20 20" className={`w-6 h-6 ${h < 6 ? "hidden" : ""}`} aria-hidden><path d="M14 2a8.500 8.500 0 1 0 4 11.500A7 7 0 0 1 14 2Z" fill="#ffe9a8" /></svg></span>
              <span className="self-center pl-2.5 font-playfair text-[22px] leading-none whitespace-nowrap">{fmt(h, 1)} h</span>
            </span>
          </li>
        ))}
      </ul>
    </StoryPanel>
  );
}

const DOL: [string, number, string][] = [["Uttar Pradesh", 2397, "#8adcf0"], ["Bihar", 2220, "#3da5ff"], ["West Bengal", 815, "#5ee0a0"], ["Assam", 635, "#ffd23f"], ["Jharkhand", 162, "#ff9eb1"], ["Rajasthan and MP", 95, "#ff7a5c"], ["Punjab (Indus dolphin)", 3, "#ffffff"]];
export function DolphinRiver() {
  const total = DOL.reduce((a, d) => a + d[1], 0);
  const wave = (y: number, k: number) => Array.from({ length: 41 }, (_, i) => [i * 2.5, y + Math.sin(i / 5.2 + k * 0.1) * 3.4 + Math.sin(i / 2.7) * 1.1] as [number, number]);
  let acc = 5;
  const bands = DOL.map(([n, v, c], k) => { const h = (v / total) * 88, a = acc; acc += h; return { n, v, c, a, h, k }; });
  return (
    <StoryPanel theme={T.ocean} title="Two states hold 73% of India's river dolphins" deck="The river is split by state. A wider stream means more dolphins." source="MoEFCC and Wildlife Institute of India, as reported by Down To Earth and DD News." note="Rajasthan and Madhya Pradesh share the Chambal and were reported as one figure. Three Indus river dolphins were found, all in Punjab. Their stream is too thin to see.">
      <Plot
        className="h-[380px] sm:h-[470px] -mx-5 sm:-mx-8 lg:-mx-10"
        label={DOL.map((d) => `${d[0]} ${d[1]}`).join(", ")}
        svg={bands.map((b) => {
          const p = wave(b.a, b.k), q = wave(b.a + b.h, b.k).reverse();
          return <path key={b.n} d={`${p.map(([x, y], i) => `${i ? "L" : "M"}${r2(x)} ${r2(y)}`).join("")}${q.map(([x, y]) => `L${r2(x)} ${r2(y)}`).join("")}Z`} fill={b.c} data-tip={`${fmt(b.v)}|${b.n}`} />;
        })}
      >
        {bands.slice(0, 4).map((b) => (
          <At key={b.n} x={7} y={b.a + b.h / 2 + 2.5} className="-translate-y-1/2 flex items-center gap-4 text-[#06283a] pointer-events-none whitespace-nowrap">
            <span className={`font-playfair leading-none ${b.v > 1000 ? "text-[34px] sm:text-[52px]" : "text-[24px] sm:text-[34px]"}`}>{fmt(b.v)}</span><Name>{b.n}</Name>
          </At>
        ))}
        {bands.slice(0, 2).map((b, i) => <At key={`d${b.n}`} x={72 + i * 6} y={b.a + b.h / 2 + 1} className="-translate-y-1/2 w-[90px] sm:w-[150px] pointer-events-none"><svg viewBox="0 0 150 70" aria-hidden><path d="M4 40C14 30 34 24 54 20 60 8 72 4 80 3 78 10 78 15 80 19 104 22 120 32 132 44 140 44 146 50 148 58 140 54 134 54 130 56 132 62 130 66 126 68 124 60 118 54 110 50 88 56 62 54 44 48 36 58 28 62 20 62 24 56 26 50 28 45 18 44 8 44 2 44Z" fill="#063f55" /></svg></At>)}
      </Plot>
      <div className="flex flex-wrap gap-x-10 gap-y-4 mt-7">{bands.slice(4).map((b) => <div key={b.n}><Mid c={b.c}>{b.v}</Mid><Small>{b.n}</Small></div>)}</div>
    </StoryPanel>
  );
}
