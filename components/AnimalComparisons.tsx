import type { ReactNode } from "react";
import Panel, { type PanelTheme } from "@/components/stage/Panel";
import { T } from "@/components/stage/themes";
import { DROP, Mid, Name, Small, fmt, r2 } from "@/components/stage/kit";

// Ten animal facts. Each one is drawn from its own measurement: pulses, eyes, arcs, moons.
const TYPICAL = "Typical published values gathered by SankhyaIQ in July 2026. Figures vary between studies.";
const TOPICS = ["Heartbeats", "Speed", "Sleep", "Pregnancy", "Jumping", "Lifespan", "Loudness", "Eyes", "Migration", "Blood"];

function Fact({ n, theme, title, deck, note, wide, children }: { n: number; theme: PanelTheme; title: string; deck: string; note: string; wide?: boolean; children: ReactNode }) {
  return (
    <div id={`field-notes-${n}`} className={`scroll-mt-6 grid ${wide ? "lg:col-span-2" : ""}`}>
      <Panel theme={theme} title={title} deck={deck} source={TYPICAL} headClass={wide ? "max-w-[34ch]" : undefined}>
        {children}
        <p className="font-plex text-[15px] leading-[23px] mt-7 max-w-[70ch]">{note}</p>
      </Panel>
    </div>
  );
}

// 1. A pulse line for four seconds of each heart.
const BEATS: [string, number, number, string, string][] = [["Etruscan shrew", 800, 2, "0.8 bn", "#ea580c"], ["House mouse", 550, 3, "0.9 bn", "#ffffff"], ["Domestic cat", 150, 15, "1.2 bn", "#f8b48a"], ["Human", 70, 73, "2.7 bn", "#2360d8"], ["Asian elephant", 28, 65, "0.9 bn", "#ea580c"], ["Blue whale", 8, 85, "0.5 bn", "#ffffff"]];
function pulse(bpm: number) {
  const n = (bpm / 60) * 8, seg = 500 / n;
  let d = "M0 24";
  for (let i = 0; i < Math.ceil(n); i++) {
    const w = Math.min(seg, 34), x = i * seg + (n < 2 ? 60 : seg * 0.3);
    if (x + w > 500) break;
    d += `L${r2(x)} 24L${r2(x + w * 0.12)} 4L${r2(x + w * 0.28)} 42L${r2(x + w * 0.4)} 24`;
  }
  return `${d}L500 24`;
}
const Heartbeats = () => (
  <ul className="space-y-4">
    {BEATS.map(([n, bpm, life, total, c]) => (
      <li key={n} className="grid grid-cols-[104px_minmax(0,1fr)_64px] sm:grid-cols-[128px_minmax(0,1fr)_84px] items-center gap-3" data-tip={`${bpm} beats a minute|${n}|Lives about ${life} years`}>
        <span><Name>{n}</Name><Small>{bpm} a minute</Small></span>
        <svg viewBox="0 0 500 46" preserveAspectRatio="none" className="w-full h-11" aria-hidden><path d={pulse(bpm)} fill="none" stroke={c} strokeWidth="2.200" strokeLinejoin="round" vectorEffect="non-scaling-stroke" /></svg>
        <span className="font-playfair text-[25px] sm:text-[32px] leading-none text-right" style={{ color: c }}>{total}</span>
      </li>
    ))}
  </ul>
);

// 2. One tick is one body length covered in a second.
const SPEED: [string, number, string, string][] = [["Californian mite", 322, "0.8 km/h", "#ea580c"], ["Peregrine falcon", 216, "389 km/h in a dive", "#2360d8"], ["Tiger beetle", 120, "9 km/h", "#0b8f63"], ["Cheetah", 16, "104 km/h", "#9dbbf2"], ["Human sprinter", 6, "43 km/h", "#12263f"]];
const Speed = () => (
  <ul className="space-y-5">
    {SPEED.map(([n, v, abs, c]) => (
      <li key={n} data-tip={`${v} body lengths a second|${n}|${abs}`}>
        <div className="flex items-baseline gap-3 mb-1.5"><span className="font-playfair text-[34px] leading-none">{v}</span><Name>{n}</Name><Small>{abs}</Small></div>
        <svg viewBox={`0 0 324 ${Math.ceil(v / 108) * 11}`} className="w-full h-auto" aria-hidden>{Array.from({ length: v }, (_, i) => <rect key={i} x={(i % 108) * 3} y={Math.floor(i / 108) * 11} width="1.900" height="9" rx="0.900" fill={c} />)}</svg>
      </li>
    ))}
  </ul>
);

// 3. The dark slice of the moon is the part of the day spent asleep.
const SLEEP: [string, number][] = [["Koala", 22], ["Little brown bat", 19], ["Python", 18], ["Tiger", 15], ["Human", 8], ["Cow", 4], ["Elephant", 2], ["Giraffe", 1.9]];
const Sleep = () => (
  <div className="grid grid-cols-4 gap-x-4 gap-y-7">
    {SLEEP.map(([n, h]) => {
      const a = (h / 24) * Math.PI * 2 - Math.PI / 2;
      return (
        <div key={n} className="text-center" data-tip={`${h} hours|${n} asleep in a day`}>
          <svg viewBox="-50 -50 100 100" className="w-full max-w-[120px] h-auto mx-auto" aria-hidden>
            <circle r="48" fill="#12263f" /><path d={`M0 0V-48A48 48 0 ${h > 12 ? 1 : 0} 1 ${r2(Math.cos(a) * 48)} ${r2(Math.sin(a) * 48)}Z`} fill="#f8b48a" />
            {[[-16, -20, 6], [18, 10, 9], [-8, 24, 5], [22, -22, 4]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill="#12263f" opacity="0.13" />)}
          </svg>
          <p className="font-playfair text-[26px] sm:text-[34px] leading-none mt-2">{h} h</p><Name className="mt-1 !text-[13px] sm:!text-[15px]">{n}</Name>
        </div>
      );
    })}
  </div>
);

// 4. One bead is ten days.
const WAIT: [string, number, string][] = [["Virginia opossum", 13, "#ea580c"], ["House mouse", 20, "#f8b48a"], ["Domestic dog", 63, "#2360d8"], ["Human", 280, "#9dbbf2"], ["Giraffe", 455, "#0b8f63"], ["Black rhino", 480, "#12263f"], ["African elephant", 660, "#a63c05"]];
const Waiting = () => (
  <ul className="space-y-3.5">
    {WAIT.map(([n, d, c]) => (
      <li key={n} className="grid grid-cols-[104px_minmax(0,1fr)] sm:grid-cols-[140px_minmax(0,1fr)] gap-3 items-center" data-tip={`${d} days|${n}`}>
        <span><Name>{n}</Name><Small>{d} days</Small></span>
        <span className="flex flex-wrap gap-[3px]">
          {Array.from({ length: Math.ceil(d / 10) }, (_, i) => { const part = Math.min(1, d / 10 - i); return <span key={i} className="w-[11px] h-[11px] rounded-full overflow-hidden bg-white"><span className="block h-full" style={{ width: `${part * 100}%`, background: c }} /></span>; })}
        </span>
      </li>
    ))}
  </ul>
);

// 5. All the leaps start from one spot. Height and reach follow body lengths.
const JUMP: [string, number, string][] = [["Flea", 150, "#ea580c"], ["Froghopper", 100, "#2360d8"], ["Grasshopper", 20, "#0b8f63"], ["Bush baby", 10, "#9dbbf2"], ["Kangaroo", 7, "#f8b48a"], ["Human", 5, "#12263f"]];
const Jumping = () => (
  <>
    <svg viewBox="0 0 600 300" className="w-full h-auto" role="img" aria-label={JUMP.map((j) => `${j[0]} ${j[1]} body lengths`).join(", ")}>
      {JUMP.map(([n, v, c]) => { const w = (v / 150) * 580; return <path key={n} d={`M8 290Q${r2(8 + w / 2)} ${r2(290 - w * 0.96)} ${r2(8 + w)} 290`} fill={c} fillOpacity="0.16" stroke={c} strokeWidth="4" data-tip={`${v} body lengths|${n}`} />; })}
      <path d="M0 292H600" stroke="#12263f" strokeWidth="3" />
    </svg>
    <div className="grid grid-cols-3 gap-x-4 gap-y-4 mt-5">{[...JUMP, ["Elephant", 0, "#2360d8"] as [string, number, string]].map(([n, v, c]) => <div key={n}><Mid c={c} className="!text-[32px] !leading-[32px]">{v ? `${v}×` : "None"}</Mid><Name>{n}</Name></div>)}</div>
  </>
);

// 6. A coil wound to scale: length along it is years lived.
const LIFE: [string, string, number, string][] = [["Mayfly", "1 day", 1 / 365, "#ffffff"], ["Housefly", "28 days", 28 / 365, "#ea580c"], ["Mouse", "2.5 years", 2.5, "#f8b48a"], ["Dog", "13 years", 13, "#2360d8"], ["Human", "73 years", 73, "#a63c05"], ["Galapagos tortoise", "150 years", 150, "#0b8f63"], ["Bowhead whale", "200 years", 200, "#9dbbf2"], ["Greenland shark", "400 years", 400, "#153f96"], ["Ocean quahog", "507 years", 507, "#8fd0b7"]];
function Lifespan() {
  const pts: [number, number, number][] = [];
  let len = 0;
  for (let i = 0; i <= 1080; i++) { const a = (i / 180) * Math.PI - Math.PI / 2, r = 26 + i * 0.152, p = [Math.cos(a) * r, Math.sin(a) * r]; if (i) len += Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]); pts.push([p[0], p[1], len]); }
  const upTo = (y: number) => pts.filter((p) => p[2] <= (y / 507) * len + 0.01);
  const path = (q: typeof pts) => q.map((p, i) => `${i ? "L" : "M"}${r2(p[0])} ${r2(p[1])}`).join("");
  return (
    <div className="grid sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] gap-10 items-center">
      <svg viewBox="-200 -200 400 400" className="w-full h-auto" role="img" aria-label={LIFE.map((l) => `${l[0]} ${l[1]}`).join(", ")}>
        {[...LIFE].reverse().map(([n, l, y, c]) => <path key={n} d={path(upTo(y).length > 1 ? upTo(y) : pts.slice(0, 2))} fill="none" stroke={c} strokeWidth="19" strokeLinecap="butt" data-tip={`${l}|${n}`} />)}
      </svg>
      <ul className="space-y-2">{[...LIFE].reverse().map(([n, l, , c]) => <li key={n} className="flex items-baseline gap-3 border-b border-white/20 pb-2"><span className="w-4 h-4 rounded-full self-center" style={{ background: c }} /><Name className="flex-1">{n}</Name><span className="font-playfair text-[25px] leading-none">{l}</span></li>)}</ul>
    </div>
  );
}

// 7. Rings spread with the decibel level. Water and air are kept apart because their scales differ.
const LOUD: [string, string, [string, number, string][]][] = [["In water", "#2360d8", [["Sperm whale", 230, "clicks"], ["Snapping shrimp", 218, "a thumb long"], ["Blue whale", 188, "call"]]], ["In air", "#ea580c", [["Howler monkey", 140, "call"], ["Kakapo", 132, "boom"], ["Human", 90, "shout"]]]];
const Loudness = () => (
  <div className="space-y-7">
    {LOUD.map(([where, c, list]) => (
      <div key={where}>
        <Name>{where}</Name>
        <div className="grid grid-cols-3 gap-4 mt-2">
          {list.map(([n, db, s]) => { const k = Math.round((db - 60) / 18); return (
            <div key={n} className="text-center" data-tip={`${db} decibels|${n}, ${s}`}>
              <svg viewBox="-60 -60 120 120" className="w-full max-w-[170px] mx-auto h-auto" aria-hidden>{Array.from({ length: k }, (_, i) => <circle key={i} r={6 + (i + 1) * 5.500} fill="none" stroke={c} strokeWidth="2.600" opacity={r2(1 - i / (k + 2))} />)}<circle r="6" fill="#ea580c" /></svg>
              <p className="font-playfair text-[30px] leading-none">{db}</p><Name>{n}</Name><Small>{s}</Small>
            </div>
          ); })}
        </div>
      </div>
    ))}
  </div>
);

// 8. Eyeballs at one true scale.
const EYES: [string, number, string, string][] = [["Colossal squid", 27, "#ea580c", "27 cm"], ["Blue whale", 15, "#2360d8", "15 cm"], ["Ostrich", 5, "#f8b48a", "5 cm"], ["Human", 2.4, "#0b8f63", "2.4 cm"], ["Tarsier", 1.6, "#a63c05", "1.6 cm"]];
function Eyes() {
  const X = [140, 360, 478, 552, 606];
  return (
    <svg viewBox="0 0 640 340" className="w-full h-auto" role="img" aria-label={EYES.map((e) => `${e[0]} ${e[3]}`).join(", ")}>
      {EYES.map(([n, d, c, s], i) => { const r = d * 5, cx = X[i], cy = 278 - r; return (
        <g key={n} data-tip={`${s}|Eye of a ${n.toLowerCase()}`}>
          <circle cx={cx} cy={cy} r={r} fill="#ffffff" stroke="#12263f" strokeWidth={Math.max(1, r * 0.025)} /><circle cx={cx} cy={cy} r={r * 0.62} fill={c} />
          {r > 20 && Array.from({ length: 36 }, (_, k) => <path key={k} d={`M0 ${-r * 0.34}V${-r * 0.6}`} transform={`translate(${cx} ${cy}) rotate(${k * 10})`} stroke="#ffffff" strokeOpacity="0.35" strokeWidth={r * 0.02} />)}
          <circle cx={cx} cy={cy} r={r * 0.32} fill="#12263f" /><circle cx={cx - r * 0.16} cy={cy - r * 0.2} r={r * 0.11} fill="#ffffff" />
          <text x={cx} y={302} textAnchor="middle" fontSize={i < 2 ? 17 : 13} fontWeight={600} fill="#12263f" className="hidden sm:block">{n}</text><text x={cx} y={324} textAnchor="middle" fontSize="16" fill="#12263f" className="hidden sm:block">{s}</text>
        </g>
      ); })}
    </svg>
  );
}

// 9. Each full ring is one trip around the Earth.
const TRIPS: [string, number, string][] = [["Arctic tern", 90000, "#ea580c"], ["Sooty shearwater", 64000, "#0b8f63"], ["Leatherback turtle", 16000, "#2360d8"], ["Humpback whale", 16000, "#f8b48a"], ["Caribou", 5000, "#ffffff"], ["Monarch butterfly", 4000, "#a63c05"]];
const Migration = () => (
  <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-5 gap-y-8">
    {TRIPS.map(([n, km, c]) => {
      const laps = km / 40075;
      return (
        <div key={n} className="text-center" data-tip={`${fmt(km)} km|${n}, in a year|${fmt(laps, 1)} times around the Earth`}>
          <svg viewBox="-70 -70 140 140" className="w-full max-w-[190px] mx-auto h-auto" aria-hidden>
            <circle r="27" fill="#2360d8" /><path d="M-17-13q9-9 19-6t12 6-9 10-3 10-13-3-6-17Z" fill="#0b8f63" />
            {Array.from({ length: Math.ceil(laps) }, (_, k) => { const p = Math.min(1, laps - k), r = 38 + k * 12, L = 2 * Math.PI * r; return <circle key={k} r={r} fill="none" stroke={c} strokeWidth="6" strokeLinecap="round" strokeDasharray={p === 1 ? undefined : `${r2(L * p)} ${r2(L)}`} transform="rotate(-90)" />; })}
          </svg>
          <p className="font-playfair text-[28px] sm:text-[34px] leading-none mt-1">{fmt(km)}</p><Name>{n}</Name>
        </div>
      );
    })}
  </div>
);

const BLOOD: [string, string, string, string][] = [["Red", "Iron", "Most animals with a backbone", "#ea580c"], ["Blue", "Copper", "Horseshoe crab and octopus", "#2360d8"], ["Green", "Biliverdin", "Some New Guinea skinks", "#0b8f63"], ["Violet", "Hemerythrin", "Peanut worms", "#9dbbf2"], ["Clear", "No pigment", "Antarctic icefish", "#c9d3df"]];
const Blood = () => (
  <div className="grid grid-cols-2 sm:grid-cols-5 gap-x-5 gap-y-8">
    {BLOOD.map(([n, p, who, c]) => (
      <div key={n} className="text-center" data-tip={`${n}|${p}|${who}`}>
        <svg viewBox="0 0 20 24" className="w-full max-w-[120px] mx-auto h-auto" aria-hidden><path d={DROP} fill={c} stroke={n === "Clear" ? "#12263f" : "none"} strokeWidth="0.300" /><path d="M5.200 15.500a5 5 0 0 0 3 4.600" fill="none" stroke="#ffffff" strokeOpacity={n === "Clear" ? 0 : 0.6} strokeWidth="1.100" strokeLinecap="round" /></svg>
        <Mid className="mt-3">{n}</Mid><Name>{p}</Name><Small>{who}</Small>
      </div>
    ))}
  </div>
);

export default function AnimalComparisons() {
  return (
    <section id="field-notes" className="mb-20 scroll-mt-6">
      <h2 className="font-playfair text-[40px] leading-[42px] lg:text-[60px] lg:leading-[60px] tracking-[-1px] text-navy max-w-[20ch]">Ten uncommon facts from the animal kingdom</h2>
      <p className="font-plex text-base lg:text-lg text-muted max-w-2xl mt-3 leading-relaxed">Measurements that overturn what size, speed and time seem to promise. Hover or tap any picture for the number.</p>
      <nav aria-label="Jump to an animal fact" className="my-8 flex flex-wrap gap-2">
        {TOPICS.map((t, i) => <a key={t} href={`#field-notes-${i + 1}`} className="rounded-full border border-pill px-[18px] py-2.5 font-plex text-[15px] text-navy hover:bg-hover transition-colors">{t}</a>)}
      </nav>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Fact n={1} theme={T.brick} title="Many hearts get about a billion beats" deck="Eight seconds of heartbeat for each animal. The number on the right is the total over a lifetime." note="A shrew's heart hammers at about 800 beats a minute and it lives around two years. A blue whale's beats about 8 times and it lives past eighty. Multiply rate by lifespan and many mammals land near a billion. Humans get about 2.7 billion."><Heartbeats /></Fact>
        <Fact n={2} theme={T.marigold} title="A mite outruns a cheetah, body for body" deck="Each mark is one body length covered in a second." note="A cheetah covers about 16 of its own body lengths each second. A dust sized Californian mite covers more than 300. In plain kilometres the mite barely creeps."><Speed /></Fact>
        <Fact n={3} theme={T.storm} title="Koalas sleep 22 hours. Giraffes sleep two" deck="Each moon is one day. The bright part is time asleep." note="Dolphins and some seabirds rest one half of the brain at a time. The great frigatebird sleeps in flight during weeks over open ocean."><Sleep /></Fact>
        <Fact n={4} theme={T.petal} title="An elephant is pregnant for 22 months" deck="Each bead is ten days of pregnancy." note="A Virginia opossum is pregnant for about 13 days, then raises its young in a pouch. The deep sea frilled shark is thought to carry its young for more than three years."><Waiting /></Fact>
        <Fact n={5} theme={T.sky} title="A flea clears 150 times its own length" deck="Every leap starts from the same spot. The bigger the arc, the more body lengths cleared." note="A froghopper takes off at close to 400 times the force of gravity. A human manages about five body lengths. An elephant cannot jump at all."><Jumping /></Fact>
        <Fact n={7} theme={T.plum} title="A shrimp the size of a thumb rivals a whale" deck="Peak loudness in decibels. More rings mean a louder sound." note="Decibels in water and in air use different scales, so compare animals within a row and not across rows. Taking about 62 off a water figure gives a rough match in air. The shrimp's snap is a collapsing bubble that briefly gets as hot as the surface of the Sun."><Loudness /></Fact>
        <Fact n={6} wide theme={T.forest} title="One day or five centuries" deck="The coil is wound to scale. Length along it, from the centre out, is years lived." note="An adult mayfly may live a single day. An ocean quahog clam named Ming reached about 507 years. The immortal jellyfish can return to an early stage of life and begin again, so it has no fixed limit."><Lifespan /></Fact>
        <Fact n={8} theme={T.lagoon} title="The largest eye is wider than a football" deck="Five eyeballs drawn to the same scale: colossal squid, blue whale, ostrich, human and tarsier." note="The colossal squid's eye is about 27 cm across, the largest known. An ostrich's eye is bigger than its brain. Each eye of the tiny tarsier is about as big as its brain and cannot turn, so it swivels its head instead."><Eyes /></Fact>
        <Fact n={9} theme={T.ocean} title="An Arctic tern flies far enough to circle the Earth twice" deck="Distance covered in a year, in kilometres. One full ring is one trip around the Equator." note="Over a life of thirty years a tern can cover the distance to the Moon and back more than three times. Monarch butterflies make their trip over several generations."><Migration /></Fact>
        <Fact n={10} wide theme={T.sand} title="Blood comes in at least five colours" deck="The chemical that carries oxygen, or the lack of one, sets the colour." note="Copper turns the blood of octopuses blue and works well in cold water with little oxygen. Green blooded skinks carry a level of bile pigment that would poison a human. Icefish have no haemoglobin at all."><Blood /></Fact>
      </div>
    </section>
  );
}
