import { Bars, Columns, Ladder, Shapes, Stack, Timeline, Waffle, type PlateSpec } from "./kit";

export const meta = {
  title: "The universe to scale, in fifteen charts",
  intro: "Planets, light, heat and time, each drawn against something familiar.",
};

// ─── Drawings used by numbers 11 to 15 ──────────────────────────────────────

const ink = "var(--ink)";
const muted = "var(--muted)";

// Each full disc is 24 hours. The last disc is filled only as far as the day goes.
function DayDiscs({ hours, cols, r = 7, fill = "var(--mid)", label }: { hours: number; cols: number; r?: number; fill?: string; label: string }) {
  const n = Math.ceil(hours / 24 - 1e-6);
  const gap = r * 2 + 2;
  return (
    <svg viewBox={`0 0 ${cols * gap} ${Math.ceil(n / cols) * gap}`} className="w-full h-auto block" role="img" aria-label={label}>
      {Array.from({ length: n }, (_, i) => {
        const x = (i % cols) * gap + r + 1;
        const y = Math.floor(i / cols) * gap + r + 1;
        const f = Math.min(1, hours / 24 - i);
        if (f > 0.999) return <circle key={i} cx={x} cy={y} r={r} fill={fill} />;
        const a = f * 2 * Math.PI;
        const end = `${(x + r * Math.sin(a)).toFixed(2)} ${(y - r * Math.cos(a)).toFixed(2)}`;
        return (
          <g key={i}>
            <circle cx={x} cy={y} r={r} fill="var(--pale)" />
            <path d={`M${x} ${y}V${y - r}A${r} ${r} 0 ${f > 0.5 ? 1 : 0} 1 ${end}Z`} fill={fill} />
          </g>
        );
      })}
    </svg>
  );
}

const SHORT_DAYS = [
  { name: "Jupiter", hours: 9.9 },
  { name: "Saturn", hours: 10.7 },
  { name: "Neptune", hours: 16.1 },
  { name: "Uranus", hours: 17.2 },
  { name: "Earth", hours: 24, hl: true },
  { name: "Mars", hours: 24.7 },
];

function DayLengths() {
  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-[16fr_13fr] gap-x-8 gap-y-5 items-end">
        {[{ name: "Mercury", hours: 4222.6, days: "176 Earth days", cols: 16 }, { name: "Venus", hours: 2802, days: "117 Earth days", cols: 13 }].map((p) => (
          <div key={p.name}>
            <p className="font-plex text-[13px] text-navy mb-2"><b className="font-semibold">{p.name}</b> {p.days}</p>
            <DayDiscs hours={p.hours} cols={p.cols} fill={p.name === "Mercury" ? "var(--strong)" : "var(--mid)"} label={`One day on ${p.name} lasts ${p.days}`} />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-x-3 gap-y-4 mt-6 pt-5 border-t border-[var(--pale)]">
        {SHORT_DAYS.map((p) => (
          <div key={p.name} className="text-center">
            <div className="mx-auto" style={{ width: p.hours > 24 ? 90 : 44 }}>
              <DayDiscs hours={p.hours} cols={p.hours > 24 ? 2 : 1} r={20} fill={p.hl ? "var(--hl)" : "var(--strong)"} label={`${p.name}, ${p.hours} hours`} />
            </div>
            <p className={`font-plex text-[13px] text-navy leading-tight mt-2 ${p.hl ? "font-semibold" : ""}`}>{p.name}</p>
            <p className="font-plex text-[13px] font-semibold text-navy tabular-nums leading-tight">{p.hours} hours</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// A thermometer with every planet at its average temperature
function PlanetThermometer() {
  const y = (t: number) => 20 + ((490 - t) / 720) * 344;
  const right = [
    { n: "Venus", t: 464, at: 32, r: 11, hl: true },
    { n: "Mercury", t: 167, at: y(167), r: 7 },
    { n: "Earth", t: 15, at: y(15), r: 11 },
    { n: "Mars", t: -65, at: y(-65) + 3, r: 8 },
  ];
  const left = [
    { n: "Jupiter", t: -110, at: 286, r: 14 },
    { n: "Saturn", t: -140, at: 317, r: 12, ring: true },
    { n: "Uranus", t: -195, at: 348, r: 12 },
    { n: "Neptune", t: -200, at: 377, r: 12 },
  ];
  const deg = (t: number) => `${t < 0 ? "−" : ""}${Math.abs(t)}°C`;
  return (
    <svg viewBox="0 0 340 424" className="w-full h-auto" role="img" aria-label="Average temperature: Venus 464, Mercury 167, Earth 15, Mars minus 65, Jupiter minus 110, Saturn minus 140, Uranus minus 195 and Neptune minus 200 degrees Celsius">
      <defs>
        <linearGradient id="planet-heat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--hl)" />
          <stop offset="0.45" stopColor="var(--soft)" />
          <stop offset="1" stopColor="var(--deep)" />
        </linearGradient>
      </defs>
      <rect x={160} y={8} width={24} height={384} rx={12} fill="#fff" stroke="var(--pale)" strokeWidth={2} />
      <circle cx={172} cy={398} r={22} fill="var(--deep)" stroke="#fff" strokeWidth={3} />
      <rect x={166} y={y(464)} width={12} height={392 - y(464)} rx={6} fill="url(#planet-heat)" />
      {[400, 300, 200, 100, 0, -100, -200].map((t) => (
        <line key={t} x1={160} x2={168} y1={y(t)} y2={y(t)} stroke={t === 0 ? ink : "var(--mid)"} strokeWidth={t === 0 ? 2.5 : 1.3} />
      ))}
      <text x={152} y={y(0) + 5} textAnchor="end" fontSize={14} fill={muted}>water freezes, 0°C</text>
      {right.map((p) => (
        <g key={p.n}>
          <path d={`M178 ${y(p.t)}L200 ${p.at}`} stroke={p.hl ? "var(--hl)" : "var(--strong)"} strokeWidth={1.6} fill="none" />
          <circle cx={212} cy={p.at} r={p.r} fill={p.hl ? "var(--hl)" : "var(--strong)"} />
          <text x={230} y={p.at + 5} fontSize={15} fill={ink}><tspan fontWeight={600}>{deg(p.t)}</tspan> {p.n}</text>
        </g>
      ))}
      <path d={`M212 ${y(430)}V${y(167) - 11}M205 ${y(430)}H219`} stroke="var(--mid)" strokeWidth={2} fill="none" strokeDasharray="3 3" />
      <text x={230} y={y(430) + 12} fontSize={14} fill={muted}>430°C by day</text>
      <text x={230} y={y(167) + 25} fontSize={14} fill={muted}>−180°C at night</text>
      {left.map((p) => (
        <g key={p.n}>
          <path d={`M166 ${y(p.t)}L150 ${p.at}`} stroke="var(--strong)" strokeWidth={1.6} fill="none" />
          <circle cx={136} cy={p.at} r={p.r} fill="var(--mid)" />
          {p.ring && <ellipse cx={136} cy={p.at} rx={20} ry={5} fill="none" stroke="var(--deep)" strokeWidth={2.5} transform={`rotate(-14 136 ${p.at})`} />}
          <text x={113} y={p.at + 5} textAnchor="end" fontSize={15} fill={ink}>{p.n} <tspan fontWeight={600}>{deg(p.t)}</tspan></text>
        </g>
      ))}
    </svg>
  );
}

// Gas torches: the flame is as long as the heat needed to melt the metal
const METALS = [
  { n: "Mercury", t: -39 }, { n: "Gallium", t: 30 }, { n: "Tin", t: 232 }, { n: "Lead", t: 327 }, { n: "Aluminium", t: 660 },
  { n: "Gold", t: 1064 }, { n: "Copper", t: 1085 }, { n: "Iron", t: 1538 }, { n: "Platinum", t: 1768 }, { n: "Tungsten", t: 3422, hl: true },
];

function MeltingFlames() {
  return (
    <svg viewBox="0 0 340 352" className="w-full h-auto" role="img" aria-label={METALS.map((m) => `${m.n} melts at ${m.t} degrees Celsius`).join(", ")}>
      <line x1={95} x2={95} y1={4} y2={348} stroke="var(--pale)" strokeWidth={2} />
      {METALS.map((m, i) => {
        const y = 19 + i * 35;
        const L = (m.t / 3422) * 178;
        const h = 9 + L * 0.028;
        const flame = (len: number, w: number) => `M95 ${y - w * 0.55}C${95 + len * 0.22} ${y - w * 1.35} ${95 + len * 0.6} ${y - w * 0.95} ${95 + len} ${y}C${95 + len * 0.6} ${y + w * 0.95} ${95 + len * 0.22} ${y + w * 1.35} 95 ${y + w * 0.55}Z`;
        return (
          <g key={m.n}>
            <text x={76} y={y + 5} textAnchor="end" fontSize={15} fontWeight={m.hl ? 600 : 400} fill={ink}>{m.n}</text>
            <path d={`M82 ${y - 7}H95V${y + 7}H82Z`} fill="var(--deep)" />
            {L > 8 && <path d={flame(L, h)} fill={m.hl ? "var(--hl)" : "var(--strong)"} />}
            {L > 60 && <path d={flame(L * 0.5, h * 0.5)} fill="#fff" opacity={0.45} />}
            {L > 0 && L <= 8 && <path d={`M95 ${y - 5}L${95 + L} ${y}L95 ${y + 5}Z`} fill="var(--strong)" />}
            {L < 0 && <path d={`M95 ${y - 7}H${95 + L}V${y + 7}H95Z`} fill="var(--soft)" />}
            <text x={95 + Math.max(L, 0) + 9} y={y + 5} fontSize={15} fontWeight={600} fill={ink}>{m.t < 0 ? `−${-m.t}` : m.t.toLocaleString("en-IN")}°C</text>
          </g>
        );
      })}
    </svg>
  );
}

// Sound waves that grow with the level: two units of length for each decibel
const SOUNDS = [
  { n: "Whisper", a: 30, b: 30 }, { n: "Normal conversation", a: 60, b: 70 }, { n: "Lawnmower", a: 80, b: 100 }, { n: "Concert", a: 94, b: 110 },
  { n: "Ambulance siren", a: 110, b: 129 }, { n: "Rocket, 1.5 km away", a: 136, b: 136, hl: true }, { n: "Fireworks", a: 140, b: 160 },
];

function SoundLadder() {
  return (
    <svg viewBox="0 0 340 366" className="w-full h-auto" role="img" aria-label={SOUNDS.map((s) => `${s.n} ${s.a === s.b ? s.a : `${s.a} to ${s.b}`} decibels`).join(", ")}>
      <line x1={142} x2={142} y1={4} y2={344} stroke="var(--deep)" strokeWidth={1.6} strokeDasharray="2 5" strokeLinecap="round" />
      <text x={142} y={362} textAnchor="middle" fontSize={14} fill={muted}>70, generally safe up to here</text>
      {SOUNDS.map((s, i) => {
        const y = 16 + i * 48;
        const bars = Array.from({ length: Math.round(s.b / 2.5) }, (_, k) => (k + 1) * 2.5);
        return (
          <g key={s.n}>
            <text x={0} y={y} fontSize={15} fontWeight={s.hl ? 600 : 400} fill={ink} stroke="var(--wash)" strokeWidth={5} paintOrder="stroke">{s.n}</text>
            <text x={334} y={y} textAnchor="end" fontSize={15} fontWeight={600} fill={ink}>{s.a === s.b ? s.a : `${s.a} to ${s.b}`}</text>
            {bars.map((d) => {
              const h = 1.5 + (d / 160) * 10.5 * (0.72 + 0.28 * Math.cos(d * 1.7));
              return <line key={d} x1={d * 2 + 1} x2={d * 2 + 1} y1={y + 18 - h} y2={y + 18 + h} stroke={s.hl ? "var(--hl)" : d > s.a ? "var(--soft)" : "var(--strong)"} strokeWidth={3} strokeLinecap="round" />;
            })}
          </g>
        );
      })}
    </svg>
  );
}

// How far one sound gets in one second, all on one scale: 340 units are 5,930 m
const LANES = [
  { n: "Air", v: 343, id: "air" }, { n: "Water", v: 1481, id: "water" }, { n: "Steel", v: 5930, id: "steel", hl: true },
];

function SoundRace() {
  const k = 326 / 5930;
  return (
    <svg viewBox="0 0 340 312" className="w-full h-auto" role="img" aria-label="In one second sound travels 343 metres in air, 1,481 metres in water and 5,930 metres in steel">
      <defs>{LANES.map((l, i) => <clipPath key={l.id} id={`lane-${l.id}`}><rect x={0} y={26 + i * 94} width={338} height={56} rx={6} /></clipPath>)}</defs>
      {LANES.map((l, i) => {
        const top = 26 + i * 94;
        const cy = top + 28;
        const front = l.v * k;
        const n = Math.max(1, Math.floor(front / 10));
        return (
          <g key={l.id}>
            <text x={0} y={top - 9} fontSize={16} fill={ink}><tspan fontWeight={600}>{l.n}</tspan></text>
            <text x={338} y={top - 9} textAnchor="end" fontSize={16} fontWeight={600} fill={ink}>{l.v.toLocaleString("en-IN")} m</text>
            <g clipPath={`url(#lane-${l.id})`}>
              <rect x={0} y={top} width={338} height={56} fill={i === 0 ? "#fff" : i === 1 ? "var(--pale)" : "#cfd7e2"} />
              {i === 1 && [12, 27, 42].map((d) => <path key={d} d={`M-6 ${top + d}${"q9 -6 18 0t18 0".repeat(10)}`} fill="none" stroke="#fff" strokeWidth={2} />)}
              {i === 2 && <><rect x={0} y={top + 7} width={338} height={6} fill="#fff" opacity={0.75} /><rect x={0} y={top + 43} width={338} height={6} fill="var(--muted)" opacity={0.35} /></>}
              {Array.from({ length: n }, (_, j) => front - j * 10).map((r, j) => (
                <circle key={r} cx={0} cy={cy} r={r} fill="none" stroke={l.hl ? "var(--hl)" : "var(--strong)"} strokeWidth={j === 0 ? 4 : 1.8} opacity={j === 0 ? 1 : Math.max(0.16, 0.75 - j * 0.02)} />
              ))}
              <circle cx={0} cy={cy} r={7} fill="var(--deep)" />
            </g>
          </g>
        );
      })}
      {[0, 1, 2, 3, 4, 5].map((d) => (
        <g key={d}>
          <line x1={d * 1000 * k + 1} x2={d * 1000 * k + 1} y1={276} y2={284} stroke={muted} strokeWidth={1.5} />
          <text x={d === 0 ? 0 : d * 1000 * k + 1} y={302} textAnchor={d === 0 ? "start" : "middle"} fontSize={14} fill={muted}>{d === 5 ? "5 km" : d}</text>
        </g>
      ))}
    </svg>
  );
}

export const plates: PlateSpec[] = [
  {
    topic: "Planets",
    wide: true,
    title: "1,300 Earths would fit inside Jupiter",
    deck: "The eight planets drawn to scale by diameter.",
    takeaway: "Jupiter is 11 times as wide as Earth. Mercury, the smallest planet, is 38% as wide.",
    source: "NASA Planetary Fact Sheet, equatorial diameters.",
    visual: (
      <Shapes
        by="width"
        maxPx={112}
        unit="Diameter in kilometres"
        items={[
          { label: "Mercury", value: 4879, display: "4,879" },
          { label: "Venus", value: 12104, display: "12,104" },
          { label: "Earth", value: 12756, display: "12,756", hl: true },
          { label: "Mars", value: 6792, display: "6,792" },
          { label: "Jupiter", value: 142984, display: "1,42,984" },
          { label: "Saturn", value: 120536, display: "1,20,536" },
          { label: "Uranus", value: 51118, display: "51,118" },
          { label: "Neptune", value: 49528, display: "49,528" },
        ]}
      />
    ),
  },
  {
    topic: "Earth and Moon",
    title: "Every other planet fits between Earth and the Moon",
    deck: "The bar is the average distance to the Moon: 3,84,400 km.",
    takeaway: "Lined up side by side, the seven other planets span 3,80,016 km. That leaves 4,384 km to spare.",
    source: "NASA Planetary Fact Sheet, mean diameters and mean lunar distance.",
    visual: (
      <Stack
        height={36}
        parts={[
          { label: "Jupiter", value: 139822, display: "1,39,822 km", shade: "strong" },
          { label: "Saturn", value: 116464, display: "1,16,464 km", shade: "mid" },
          { label: "Uranus", value: 50724, display: "50,724 km", shade: "deep" },
          { label: "Neptune", value: 49244, display: "49,244 km", shade: "alt" },
          { label: "Venus, Mars and Mercury", value: 23762, display: "23,762 km", shade: "soft" },
          { label: "Space left over", value: 4384, display: "4,384 km", shade: "hl" },
        ]}
      />
    ),
  },
  {
    topic: "Sunlight",
    title: "Sunlight takes 8 minutes 19 seconds to reach Earth",
    deck: "Time light takes to travel from the Sun to each planet.",
    takeaway: "Light reaching Neptune left the Sun more than four hours earlier.",
    source: "NASA Planetary Fact Sheet, average distance from the Sun.",
    visual: (
      <Bars
        rows={[
          { label: "Mercury", value: 3.2, display: "3.2 min" },
          { label: "Venus", value: 6.0, display: "6.0 min" },
          { label: "Earth", value: 8.3, display: "8.3 min", hl: true },
          { label: "Mars", value: 12.7, display: "12.7 min" },
          { label: "Jupiter", value: 43.3, display: "43 min" },
          { label: "Saturn", value: 79.3, display: "1 h 19 min" },
          { label: "Uranus", value: 159.6, display: "2 h 40 min" },
          { label: "Neptune", value: 250.1, display: "4 h 10 min" },
        ]}
      />
    ),
  },
  {
    topic: "Gravity",
    title: "A 60 kg person would weigh 152 kg on Jupiter",
    deck: "What a bathroom scale would read for a person who weighs 60 kg on Earth.",
    takeaway: "Your mass stays the same everywhere. The scale reads differently because each world pulls with a different force.",
    source: "NASA Planetary Fact Sheet, surface gravity.",
    visual: (
      <Columns
        height={170}
        unit="Kilograms on the scale"
        items={[
          { label: "Moon", value: 9.9, display: "10" },
          { label: "Mars", value: 22.6, display: "23" },
          { label: "Venus", value: 54.3, display: "54" },
          { label: "Earth", value: 60, display: "60", hl: true },
          { label: "Saturn", value: 63.9, display: "64" },
          { label: "Neptune", value: 68.2, display: "68" },
          { label: "Jupiter", value: 151.7, display: "152" },
        ]}
      />
    ),
  },
  {
    topic: "Heat",
    title: "Lightning is five times hotter than the surface of the Sun",
    deck: "Temperatures from deep space to the Sun's core. Each step up the scale is ten times hotter in kelvin.",
    takeaway: "A lightning bolt heats the air around it to about 27,700°C. The Sun's surface is about 5,500°C.",
    source: "NASA; US National Weather Service; World Meteorological Organization.",
    visual: (
      <Ladder
        log
        top="max"
        min={0.7}
        max={3e7}
        height={380}
        items={[
          { label: "Core of the Sun", value: 1.57e7, display: "1.5 crore °C" },
          { label: "Lightning bolt", value: 28000, display: "27,700°C", hl: true },
          { label: "Surface of the Sun", value: 5772, display: "5,500°C" },
          { label: "Surface of Venus", value: 737, display: "464°C" },
          { label: "Human body", value: 310, display: "37°C" },
          { label: "Coldest air recorded on Earth", value: 184, display: "−89.2°C" },
          { label: "Liquid nitrogen", value: 77, display: "−196°C" },
          { label: "Boomerang Nebula, coldest known place", value: 1, display: "−272°C" },
        ]}
      />
    ),
  },
  {
    topic: "Atmosphere",
    wide: true,
    title: "Space begins 100 km up",
    deck: "Heights above sea level. Each step up the scale is ten times higher.",
    takeaway: "The Kármán line at 100 km is the accepted edge of space. The International Space Station orbits four times higher.",
    source: "NASA; Fédération Aéronautique Internationale.",
    visual: (
      <Ladder
        log
        top="max"
        min={3}
        max={600}
        height={340}
        items={[
          { label: "International Space Station", value: 408, display: "408 km" },
          { label: "Kármán line, the edge of space", value: 100, display: "100 km", hl: true },
          { label: "Highest parachute jump", value: 41.4, display: "41 km" },
          { label: "Ozone layer", value: 25, display: "25 km" },
          { label: "Cruising passenger jet", value: 11, display: "11 km" },
          { label: "Summit of Everest", value: 8.849, display: "8.8 km" },
        ]}
      />
    ),
  },
  {
    topic: "The body",
    title: "Six elements make up 99% of you",
    deck: "The human body by weight.",
    takeaway: "Oxygen alone is 65% of body weight, most of it locked in water.",
    source: "US National Institutes of Health; standard physiology references.",
    visual: (
      <Bars
        unit="Per cent of body weight"
        rows={[
          { label: "Oxygen", value: 65, display: "65%", hl: true },
          { label: "Carbon", value: 18.5, display: "18.5%" },
          { label: "Hydrogen", value: 9.5, display: "9.5%" },
          { label: "Nitrogen", value: 3.2, display: "3.2%" },
          { label: "Calcium", value: 1.5, display: "1.5%" },
          { label: "Phosphorus", value: 1.0, display: "1.0%" },
          { label: "Everything else", value: 1.3, display: "1.3%", dim: true },
        ]}
      />
    ),
  },
  {
    topic: "Deep time",
    title: "If Earth's history were one day, humans arrive 6 seconds before midnight",
    deck: "4.54 billion years squeezed into 24 hours.",
    takeaway: "On this clock one second is about 52,500 years. All of recorded history fits in the last tenth of a second.",
    source: "International Commission on Stratigraphy; Smithsonian National Museum of Natural History.",
    visual: (
      <Timeline
        whenWidth={76}
        items={[
          { when: "00:00", title: "Earth forms", text: "4.54 billion years ago" },
          { when: "04:26", title: "Earliest signs of life", text: "3.7 billion years ago" },
          { when: "11:19", title: "Oxygen builds up in the air", text: "2.4 billion years ago" },
          { when: "21:09", title: "Animals diversify in the Cambrian", text: "539 million years ago" },
          { when: "22:47", title: "First dinosaurs", text: "230 million years ago" },
          { when: "23:39", title: "Dinosaurs die out", text: "66 million years ago" },
          { when: "23:59:54", title: "Our species appears", text: "3 lakh years ago", hl: true },
        ]}
      />
    ),
  },
  {
    topic: "Speed",
    title: "Light is 1,560 times faster than our fastest spacecraft",
    deck: "Speeds in kilometres per hour. Each step up the scale is ten times faster.",
    takeaway: "Parker Solar Probe reached 6.92 lakh km/h in December 2024. Light covers that distance in 2.3 seconds.",
    source: "NASA.",
    visual: (
      <Columns
        log
        floor={300}
        height={170}
        unit="Kilometres per hour, log scale"
        items={[
          { label: "Sound", sub: "in air", value: 1235, display: "1,235" },
          { label: "Space Station", value: 27600, display: "27,600" },
          { label: "Earth", sub: "around the Sun", value: 107000, display: "1.07 lakh" },
          { label: "Parker probe", value: 692000, display: "6.92 lakh" },
          { label: "Light", value: 1079252849, display: "107.9 crore", hl: true },
        ]}
      />
    ),
  },
  {
    topic: "The universe",
    title: "Everything we can see is 5% of the universe",
    deck: "What the universe is made of. Each square is 1%.",
    takeaway: "Stars, planets, gas and people are all ordinary matter. The other 95% has been measured by its effects but never seen.",
    source: "NASA; Planck Collaboration, 2018 results.",
    visual: (
      <Waffle
        parts={[
          { label: "Dark energy", value: 68, display: "About 68%", shade: "strong" },
          { label: "Dark matter", value: 27, display: "About 27%", shade: "soft" },
          { label: "Ordinary matter", value: 5, display: "About 5%", shade: "hl" },
        ]}
      />
    ),
  },
  {
    topic: "Day and night",
    wide: true,
    title: "One day on Mercury lasts 176 Earth days",
    deck: "Time from one noon to the next on each planet. Every full disc is 24 hours. The lower six are drawn larger.",
    takeaway: "Jupiter has the shortest day. It turns once in under ten hours, though it is 11 times as wide as Earth.",
    source: "NASA Planetary Fact Sheet, length of day.",
    visual: <DayLengths />,
  },
  {
    topic: "Heat and cold",
    title: "Venus is the hottest planet, at 464°C",
    deck: "Average temperature of each planet. For the four giants it is taken where the air presses about as hard as at sea level on Earth.",
    takeaway: "Mercury is closer to the Sun, but it has no blanket of air to hold the heat. Its nights fall to −180°C.",
    source: "NASA Planetary Fact Sheet; NASA Science, Mercury facts.",
    visual: <PlanetThermometer />,
  },
  {
    topic: "Metals",
    title: "Gallium melts in your hand. Tungsten needs 3,422°C",
    deck: "Melting points of ten metals. The length of each flame is the temperature.",
    takeaway: "Mercury is the odd one out. It is liquid in any warm room and freezes only at −39°C.",
    source: "PubChem periodic table, US National Institutes of Health.",
    visual: <MeltingFlames />,
  },
  {
    topic: "Loudness",
    title: "A rocket roars at 136 decibels from 1.5 km away",
    deck: "Sound levels in decibels. The pale end of a wave is the usual range. Everyday sounds are weighted for the human ear and the rocket is not.",
    takeaway: "Sounds up to 70 decibels are generally safe. The louder the sound, the less time it takes to harm your hearing.",
    source: "US National Institute on Deafness and Other Communication Disorders; Brigham Young University for the Artemis I launch, 2022.",
    visual: <SoundLadder />,
  },
  {
    topic: "Sound",
    title: "Sound runs 17 times faster in steel than in air",
    deck: "How far a sound gets in one second, in metres. Air and water are at 20°C.",
    takeaway: "To cover one kilometre, sound needs 2.9 seconds in air, 0.7 seconds in water and 0.17 seconds in steel.",
    source: "Wikipedia, Speed of sound.",
    visual: <SoundRace />,
  },
];
