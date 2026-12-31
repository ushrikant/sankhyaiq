import { Bars, Big, Columns, Dots, Facts, Rings, Trend, type PlateSpec } from "./kit";

export const meta = {
  title: "How India lives, in fifteen charts",
  intro: "Census counts and national surveys on how many we are, how we learn, where we live and what our homes have.",
};

export const plates: PlateSpec[] = [
  {
    topic: "Population",
    wide: true,
    title: "India's population grew five times in 110 years",
    deck: "People counted at each census from 1901 to 2011.",
    takeaway: "1921 is the only census that recorded a fall, after the influenza pandemic of 1918. The 2011 count is the latest completed census.",
    source: "Census of India, 1901 to 2011.",
    visual: (
      <Columns
        height={190}
        unit="Crore people"
        items={[
          { label: "1901", value: 23.8 },
          { label: "1911", value: 25.2, hideValue: true },
          { label: "1921", value: 25.1, hl: true },
          { label: "1931", value: 27.9, hideValue: true },
          { label: "1941", value: 31.9, hideValue: true },
          { label: "1951", value: 36.1 },
          { label: "1961", value: 43.9, hideValue: true },
          { label: "1971", value: 54.8 },
          { label: "1981", value: 68.3, hideValue: true },
          { label: "1991", value: 84.6 },
          { label: "2001", value: 102.9, hideValue: true },
          { label: "2011", value: 121.1 },
        ]}
      />
    ),
  },
  {
    topic: "Literacy",
    title: "Literacy rose from 18% to 73% in 60 years",
    deck: "Share of people aged seven and above who can read and write. Before 1981 the rate was for ages five and above.",
    takeaway: "In 2011, 80.9% of men and 64.6% of women were literate.",
    source: "Census of India, 1951 to 2011.",
    visual: (
      <Trend
        unit="Per cent literate"
        points={[
          { x: "1951", y: 18.3, display: "18.3%" },
          { x: "1961", y: 28.3, show: false },
          { x: "1971", y: 34.5, show: false },
          { x: "1981", y: 43.6, display: "43.6%" },
          { x: "1991", y: 52.2, show: false },
          { x: "2001", y: 64.8, show: false },
          { x: "2011", y: 73.0, display: "73.0%", hl: true },
        ]}
      />
    ),
  },
  {
    topic: "Family size",
    title: "Two children per woman",
    deck: "Total fertility rate in each round of the National Family Health Survey.",
    takeaway: "At 2.0, India's fertility rate is below the replacement level of 2.1.",
    source: "National Family Health Survey, rounds 1 to 5. Years show when each survey ended.",
    visual: (
      <Columns
        height={150}
        unit="Children per woman"
        items={[
          { label: "1993", sub: "NFHS-1", value: 3.4, display: "3.4" },
          { label: "1999", sub: "NFHS-2", value: 2.9, display: "2.9" },
          { label: "2006", sub: "NFHS-3", value: 2.7, display: "2.7" },
          { label: "2016", sub: "NFHS-4", value: 2.2, display: "2.2" },
          { label: "2021", sub: "NFHS-5", value: 2.0, display: "2.0", hl: true },
        ]}
      />
    ),
  },
  {
    topic: "Cities",
    title: "Three in ten Indians live in towns and cities",
    deck: "Of every ten people counted in 2011, three were urban.",
    takeaway: "The urban share was 17.3% in 1951. It took 60 years to reach 31.2%.",
    source: "Census of India, 1951 and 2011.",
    visual: (
      <div className="flex flex-col gap-5">
        <Dots total={10} filled={3} label="Each figure is one tenth of India's population in 2011." />
        <Facts
          cols={3}
          items={[
            { value: "37.7 crore", label: "urban residents, 2011", hl: true },
            { value: "83.3 crore", label: "rural residents, 2011" },
            { value: "7,935", label: "towns" },
          ]}
        />
      </div>
    ),
  },
  {
    topic: "Languages",
    title: "Ten languages cover nine in ten Indians",
    deck: "Share of people by mother tongue, grouped as in the 2011 Census.",
    takeaway: "The Census groups more than 50 mother tongues under Hindi. India has 22 scheduled languages.",
    source: "Census of India 2011, language tables.",
    visual: (
      <Bars
        unit="Per cent of population"
        rows={[
          { label: "Hindi", value: 43.63, display: "43.6%", hl: true },
          { label: "Bengali", value: 8.03, display: "8.0%" },
          { label: "Marathi", value: 6.86, display: "6.9%" },
          { label: "Telugu", value: 6.7, display: "6.7%" },
          { label: "Tamil", value: 5.7, display: "5.7%" },
          { label: "Gujarati", value: 4.58, display: "4.6%" },
          { label: "Urdu", value: 4.19, display: "4.2%" },
          { label: "Kannada", value: 3.61, display: "3.6%" },
          { label: "Odia", value: 3.1, display: "3.1%" },
          { label: "Malayalam", value: 2.88, display: "2.9%" },
        ]}
      />
    ),
  },
  {
    topic: "Homes",
    wide: true,
    title: "Electricity reaches 97% of homes. Clean cooking fuel reaches 59%.",
    deck: "What Indian households had when surveyors visited between 2019 and 2021.",
    takeaway: "Power and drinking water are close to universal. Four in ten households still cook mainly with wood, dung or coal.",
    source: "National Family Health Survey 5 (2019 to 2021), India fact sheet.",
    visual: (
      <Rings
        items={[
          { label: "Electricity", value: 96.8, display: "96.8%" },
          { label: "Improved drinking water source", value: 95.9, display: "95.9%" },
          { label: "Improved sanitation", value: 70.2, display: "70.2%" },
          { label: "Clean cooking fuel", value: 58.6, display: "58.6%", hl: true },
        ]}
      />
    ),
  },
  {
    topic: "Poverty",
    title: "24.8 crore people left poverty in nine years",
    deck: "Share of people who are poor on health, education and living standards together.",
    takeaway: "Multidimensional poverty fell from 29.2% in FY2014 to 11.3% in FY2023, by NITI Aayog's estimate.",
    source: "NITI Aayog, Multidimensional Poverty in India since 2005-06 (2024). FY2014 and FY2023 are projected estimates.",
    visual: (
      <Columns
        height={160}
        unit="Per cent of population in multidimensional poverty"
        items={[
          { label: "FY2006", value: 55.3, display: "55.3%" },
          { label: "FY2014", value: 29.2, display: "29.2%" },
          { label: "FY2016", value: 24.9, display: "24.9%" },
          { label: "FY2021", value: 15.0, display: "15.0%" },
          { label: "FY2023", value: 11.3, display: "11.3%", hl: true },
        ]}
      />
    ),
  },
  {
    topic: "Sex ratio",
    title: "943 women for every 1,000 men",
    deck: "Women per 1,000 men at each census since independence.",
    takeaway: "The ratio fell to 927 in 1991 and rose in the two censuses after that. Kerala had the highest in 2011 at 1,084.",
    source: "Census of India, 1951 to 2011.",
    visual: (
      <Trend
        yMin={900}
        yMax={960}
        unit="Women per 1,000 men. The scale starts at 900."
        points={[
          { x: "1951", y: 946, display: "946" },
          { x: "1961", y: 941, show: false },
          { x: "1971", y: 930, show: false },
          { x: "1981", y: 934, show: false },
          { x: "1991", y: 927, display: "927", hl: true },
          { x: "2001", y: 933, show: false },
          { x: "2011", y: 943, display: "943" },
        ]}
      />
    ),
  },
  {
    topic: "States",
    title: "Uttar Pradesh had more people than Brazil",
    deck: "The most populous states at the 2011 Census.",
    takeaway: "Uttar Pradesh counted 19.98 crore people in 2011. Brazil's census a year earlier counted 19.07 crore.",
    source: "Census of India 2011; IBGE, Brazil Census 2010.",
    visual: (
      <Bars
        unit="Crore people, 2011"
        rows={[
          { label: "Uttar Pradesh", value: 19.98, display: "19.98", hl: true },
          { label: "Maharashtra", value: 11.24, display: "11.24" },
          { label: "Bihar", value: 10.41, display: "10.41" },
          { label: "West Bengal", value: 9.13, display: "9.13" },
          { label: "Andhra Pradesh", sub: "before bifurcation", value: 8.46, display: "8.46" },
          { label: "Madhya Pradesh", value: 7.26, display: "7.26" },
          { label: "Tamil Nadu", value: 7.21, display: "7.21" },
          { label: "Rajasthan", value: 6.85, display: "6.85" },
        ]}
      />
    ),
  },
  {
    topic: "Census",
    title: "The 2011 Census in six numbers",
    deck: "The last full count of India, taken in February 2011.",
    takeaway: "The average household had 4.9 people. Seven in ten Indians lived in a village.",
    source: "Census of India 2011.",
    visual: (
      <div className="flex flex-col gap-4">
        <Big value="121.1 crore" caption="people counted" />
        <Facts
          items={[
            { value: "24.67 crore", label: "households" },
            { value: "4.9", label: "people per household", hl: true },
            { value: "6.41 lakh", label: "villages" },
            { value: "7,935", label: "towns" },
            { value: "640", label: "districts" },
            { value: "68.8%", label: "lived in rural areas" },
          ]}
        />
      </div>
    ),
  },
  {
    topic: "What homes own",
    title: "59% of village homes now own a motor vehicle. In 2012 it was 19%.",
    deck: "Each room is filled up to the share of village homes that own the thing. Dark is the survey of 2011 to 2012. The lighter part was added by 2023 to 2024.",
    takeaway: "In towns 68.2% of homes own a motor vehicle and 68.1% a fridge. Motor vehicles here are scooters, motorcycles and cars.",
    source: "EAC-PM paper on durable goods (2025), from the Household Consumption Expenditure Surveys of 2011-12 and 2023-24.",
    visual: <HomeRooms />,
  },
  {
    topic: "Staying in school",
    title: "Of 100 children who start Class 1, 52 stay to Class 12",
    deck: "Share of children who are still in school at the end of each stage, 2025-26 rates. The width of the stream is to scale.",
    takeaway: "The biggest loss comes last. More children leave between Classes 9 and 12 than in all the years before.",
    source: "Ministry of Education, UDISE+ 2025-26, retention rates.",
    visual: <SchoolStream />,
  },
  {
    topic: "Reading gap",
    wide: true,
    title: "The reading gap between men and women was 27 points in 1981. It is 13 now.",
    deck: "Share of men and women who can read and write. The open part of the zip is the gap between them.",
    takeaway: "In 1951 only 9% of women could read and write. By 2024 it was 75%, against 87% of men.",
    source: "Census of India, 1951 to 2011; Periodic Labour Force Survey, July 2023 to June 2024. Ages seven and above from 1981, five and above before that.",
    visual: <ReadingZip />,
  },
  {
    topic: "Age at marriage",
    title: "20% of young women were married before 18. In 2006 it was 47%.",
    deck: "Women aged 20 to 24 who were married before they turned 18. Each bangle has 100 beads, one for every woman in a hundred.",
    takeaway: "The rate is 23.3% in villages and 11.4% in towns. Among men aged 25 to 29, 15.9% were married before 21.",
    source: "National Family Health Survey, rounds 3 to 6. Years show when each survey ended.",
    visual: <Bangles />,
  },
  {
    topic: "Long lives",
    title: "Indian women see four more birthdays than men",
    deck: "Extra years a woman can expect to live, from birth. One cake is one year. The three widest and the three narrowest gaps are shown with India.",
    takeaway: "Life expectancy is 72.8 years for women and 68.7 for men. Women outlive men in all 22 states and territories in the life tables.",
    source: "Sample Registration System life tables, 2020 to 2024, from the RBI Handbook of Statistics on Indian States.",
    visual: <Birthdays />,
  },
];

// ─── Drawings for plates 11 to 15 ───────────────────────────────────────────

const INK = "var(--ink)";
const plex = "font-plex";
const head = "font-playfair font-bold";

// A house with four rooms. Each room is filled from the floor to the share of homes that own the thing.
function HomeRooms() {
  const W = 184, H = 150, top = 96;
  const rooms = [
    { x: 12, y: top, name: "Mobile phone", then: 77.6, now: 96.5, label: "96.5%", was: "77.6%" },
    { x: 204, y: top, name: "Television", then: 49.6, now: 61.1, label: "61.1%", was: "49.6%" },
    { x: 12, y: top + H + 8, name: "Motor vehicle", then: 19, now: 59, label: "59%", was: "19%", hl: true },
    { x: 204, y: top + H + 8, name: "Fridge", then: 9.4, now: 33.2, label: "33.2%", was: "9.4%" },
  ];
  const line = { stroke: "var(--ink)", strokeWidth: 2.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  const things = [
    <g key="phone" {...line} fill="#fff"><rect x={-19} y={-76} width={38} height={72} rx={7} /><path d="M-19 -62H19M-19 -18H19" /><path d="M-4 -11H4" /></g>,
    <g key="tv" {...line} fill="#fff"><path d="M-14 -4H14M0 -4V-14" /><rect x={-33} y={-60} width={66} height={46} rx={4} /><path d="M-23 -48L-12 -37" stroke="var(--soft)" /></g>,
    <g key="scooter" {...line} fill="#fff"><path d="M24 -62H36M30 -62L38 -20M34 -42L22 -20H-6C-6 -34 -14 -40 -30 -40H-40L-38 -20" /><path d="M-40 -46H-12" strokeWidth={6} /><circle cx={-27} cy={-13} r={11} /><circle cx={39} cy={-13} r={11} /></g>,
    <g key="fridge" {...line} fill="#fff"><rect x={-24} y={-94} width={48} height={90} rx={5} /><path d="M-24 -62H24M-14 -82V-70M-14 -52V-34" /></g>,
  ];
  return (
    <svg viewBox="0 0 400 420" className="w-full h-auto" role="img" aria-label="Share of village homes that own each thing, 2012 and 2024: mobile phone 77.6 and 96.5 per cent, television 49.6 and 61.1, motor vehicle 19 and 59, fridge 9.4 and 33.2.">
      <path d="M200 6L396 90H4Z" fill="var(--strong)" />
      <rect x={300} y={18} width={26} height={44} fill="var(--strong)" />
      <text x={200} y={74} textAnchor="middle" className={plex} fontSize={17} fontWeight={600} fill="#fff">Village homes</text>
      <rect x={4} y={88} width={392} height={320} fill="var(--soft)" />
      {rooms.map((r, i) => {
        const yNow = r.y + H * (1 - r.now / 100), yThen = r.y + H * (1 - r.then / 100);
        const onFill = r.now > 90, thin = H * r.then / 100 < 24;
        return (
          <g key={r.name}>
            <rect x={r.x} y={r.y} width={W} height={H} fill="#fff" />
            <rect x={r.x} y={yNow} width={W} height={r.y + H - yNow} fill={r.hl ? "var(--hl)" : "var(--mid)"} />
            <rect x={r.x} y={yThen} width={W} height={r.y + H - yThen} fill="var(--deep)" />
            <g transform={`translate(${r.x + (i === 1 ? 145 : i === 2 ? 132 : 138)} ${r.y + H})`}>{things[i]}</g>
            <text x={r.x + 10} y={r.y + (onFill ? 27 : 22)} className={plex} fontSize={16.5} fontWeight={600} fill={INK}>{r.name}</text>
            <text x={r.x + 10} y={r.y + (onFill ? 72 : 52)} className={head} fontSize={30} fill={onFill ? "#fff" : INK}>{r.label}</text>
            <text x={r.x + 10} y={thin ? yThen - 7 : r.y + H - 10} className={plex} fontSize={16} fill="#fff">{`2012: ${r.was}`}</text>
          </g>
        );
      })}
      <rect x={0} y={406} width={400} height={8} fill="var(--deep)" />
    </svg>
  );
}

// A stream of 100 children. A branch leaves it at every stage, drawn to the same scale.
function SchoolStream() {
  const K = 2, y0 = 78, end = 384;
  const stops = [
    { x: 14, left: 100, cls: "Class 1", from: 0 },
    { x: 118, left: 98.5, cls: "Class 2", from: 34 },
    { x: 204, left: 91.1, cls: "Class 5", from: 118 },
    { x: 290, left: 83.7, cls: "Class 8", from: 204 },
    { x: 418, left: 51.9, cls: "Class 12", from: 290 },
  ];
  const b = (v: number) => y0 + v * K;
  let main = `M14 ${y0}H404L420 ${b(51.9) / 2 + y0 / 2}L404 ${b(51.9)}`;
  for (let i = stops.length - 1; i > 0; i--) main += `H${stops[i].from}V${b(stops[i - 1].left)}`;
  main += "H14Z";
  const bends = stops.slice(1).map((s, i) => {
    const lo = b(stops[i].left), hi = b(s.left), w = lo - hi, r = 20, x = s.from + 8;
    return { w, x: x + r, d: `M${s.from} ${hi}H${x}A${r + w} ${r + w} 0 0 1 ${x + r + w} ${hi + r + w}V${end}l${-w / 2} 11l${-w / 2} -11V${lo + r}A${r} ${r} 0 0 0 ${x} ${lo}H${s.from}Z`, out: (stops[i].left - s.left).toFixed(1), hl: i === 3 };
  });
  return (
    <svg viewBox="0 0 430 430" className="w-full h-auto" role="img" aria-label="Of 100 children in Class 1, 98.5 stay to the end of Class 2, 91.1 to Class 5, 83.7 to Class 8 and 51.9 to Class 12.">
      <path d={main} fill="var(--strong)" />
      {bends.map((q) => <path key={q.d} d={q.d} fill={q.hl ? "var(--hl)" : "var(--mid)"} stroke="var(--wash)" strokeWidth={2} />)}
      {stops.map((s, i) => (
        <g key={s.cls} textAnchor={i === 0 ? "start" : i === 4 ? "end" : "middle"}>
          <text x={s.x} y={34} className={head} fontSize={27} fill={INK}>{i === 0 ? "100" : s.left}</text>
          <text x={s.x} y={58} className={plex} fontSize={17.5} fill="var(--muted)">{s.cls}</text>
        </g>
      ))}
      <text x={28} y={b(26) + 6} className={plex} fontSize={19} fontWeight={600} fill="#fff">Still in school</text>
      <text x={14} y={b(100) + 40} className={plex} fontSize={17.5} fill="var(--muted)">Left</text>
      {bends.map((q) => <text key={q.x} x={q.x + q.w / 2} y={420} textAnchor="middle" className={head} fontSize={q.hl ? 27 : 21} fill={INK}>{q.out}</text>)}
    </svg>
  );
}

// The gap between two lines as an open zip
function ReadingZip() {
  const pts: [number, number, number][] = [[1951, 27.16, 8.86], [1961, 40.4, 15.35], [1971, 45.96, 21.97], [1981, 56.38, 29.76], [1991, 64.13, 39.29], [2001, 75.26, 53.67], [2011, 80.9, 64.6], [2024, 87.2, 74.6]];
  const x0 = 56, x1 = 384, X = (y: number) => x0 + ((y - 1951) / 73) * (x1 - x0), Y = (v: number) => 292 - v * 2.75;
  const at = (x: number, k: 1 | 2) => {
    const i = Math.max(1, pts.findIndex((p) => X(p[0]) >= x)), a = pts[i - 1], c = pts[i], t = (x - X(a[0])) / (X(c[0]) - X(a[0]));
    return Y(a[k] + (c[k] - a[k]) * t);
  };
  const line = (k: 1 | 2) => pts.map((p) => `${X(p[0]).toFixed(1)} ${Y(p[k]).toFixed(1)}`);
  const teeth: { x: number; k: 1 | 2; d: number }[] = [];
  for (let x = x0 + 4; x < x1 - 10; x += 9) { teeth.push({ x, k: 1, d: -1 }); teeth.push({ x: x + 4.5, k: 2, d: -8 }); }
  const ym = Y(87.2), yw = Y(74.6), mid = (ym + yw) / 2;
  const gaps: [number, string][] = [[1956, "18"], [1981, "27"]];
  return (
    <svg viewBox="0 0 460 334" className="w-full h-auto" role="img" aria-label="Literacy of men and women. 1951: 27 and 9 per cent. 1981: 56 and 30. 2011: 81 and 65. 2024: 87 and 75. The gap went from 18 points to 27 and then down to 13.">
      <path d={`M${x0} 16H${x1}L${line(1).reverse().join("L")}Z`} fill="var(--strong)" />
      <path d={`M${line(2).join("L")}L${x1} 292H${x0}Z`} fill="var(--deep)" />
      {teeth.map((t) => <rect key={`${t.k}-${t.x}`} x={t.x - 2.3} y={at(t.x, t.k) + t.d} width={4.6} height={9} rx={1.4} fill={t.k === 1 ? "var(--strong)" : "var(--deep)"} />)}
      <text x={x0 + 14} y={48} className={plex} fontSize={21} fontWeight={600} fill="#fff">Men</text>
      <text x={x1 - 14} y={276} textAnchor="end" className={plex} fontSize={21} fontWeight={600} fill="#fff">Women</text>
      <text x={x0 - 8} y={Y(27.16) + 6} textAnchor="end" className={plex} fontSize={19} fontWeight={600} fill={INK}>27%</text>
      <text x={x0 - 8} y={Y(8.86) + 6} textAnchor="end" className={plex} fontSize={19} fontWeight={600} fill={INK}>9%</text>
      <text x={x1 - 18} y={ym - 12} textAnchor="end" className={plex} fontSize={19} fontWeight={600} fill="#fff">87%</text>
      <text x={x1 - 18} y={yw + 50} textAnchor="end" className={plex} fontSize={19} fontWeight={600} fill="#fff">75%</text>
      {gaps.map(([y, t]) => { const x = X(y); return <text key={y} x={x} y={(at(x, 1) + at(x, 2)) / 2 + 10} textAnchor="middle" className={head} fontSize={27} fill={INK}>{t}</text>; })}
      <g fill="var(--hl)" stroke="var(--hl)" strokeWidth={5} strokeLinejoin="round">
        <path d={`M${x1 - 10} ${ym - 6}L${x1 + 14} ${ym + 4}V${yw - 4}L${x1 - 10} ${yw + 6}Z`} />
        <circle cx={x1 + 23} cy={mid} r={7} fill="none" />
        <path d={`M${x1 + 33} ${mid - 5}H${x1 + 66}V${mid + 5}H${x1 + 33}Z`} strokeWidth={7} />
      </g>
      <path d={`M${x1 - 6} ${mid}H${x1 + 9}`} stroke="#fff" strokeWidth={3} strokeLinecap="round" />
      <circle cx={x1 + 60} cy={mid} r={3.4} fill="var(--wash)" />
      <text x={x1 + 8} y={yw + 48} className={head} fontSize={38} fill={INK}>13</text>
      <text x={x1 + 8} y={yw + 70} className={plex} fontSize={18.5} fill="var(--muted)">points</text>
      {[1951, 1981, 2024].map((y) => <text key={y} x={y === 1951 ? x0 : y === 2024 ? x1 : X(y)} y={320} textAnchor={y === 1951 ? "start" : y === 2024 ? "end" : "middle"} className={plex} fontSize={18.5} fill="var(--muted)">{y}</text>)}
    </svg>
  );
}

// Four bangles of 100 beads each
function Bangles() {
  const rings = [
    { year: "2006", n: 47, R: 180 },
    { year: "2016", n: 27, R: 146 },
    { year: "2021", n: 23, R: 112 },
    { year: "2024", n: 20, R: 78, hl: true },
  ];
  return (
    <svg viewBox="0 0 400 392" className="w-full h-auto" role="img" aria-label="Women aged 20 to 24 married before 18: 47 of 100 in 2006, 27 in 2016, 23 in 2021 and 20 in 2024.">
      {rings.map((r) => (
        <g key={r.year}>
          {Array.from({ length: 100 }).map((_, i) => {
            const w = ((r.R * Math.PI * 5) / 3 / 100) * 0.7;
            return <rect key={i} x={-w / 2} y={-r.R - 10} width={w} height={20} rx={w / 2} transform={`translate(200 194) rotate(${(4 + i * 3).toFixed(1)})`} fill={i < r.n ? (r.hl ? "var(--hl)" : "var(--strong)") : "var(--pale)"} />;
          })}
          <text x={192} y={194 - r.R + 6} textAnchor="end" className={plex} fontSize={17} fill={INK}>
            {r.year}<tspan dx={7} fontWeight={600}>{`${r.n}%`}</tspan>
          </text>
        </g>
      ))}
      <text x={200} y={204} textAnchor="middle" className={head} fontSize={46} fill={INK}>20%</text>
      <text x={200} y={226} textAnchor="middle" className={plex} fontSize={16} fill="var(--muted)">in 2024</text>
    </svg>
  );
}

// One cake for each extra year of life
function Birthdays() {
  const rows: [string, number][] = [["Himachal Pradesh", 7.1], ["Uttarakhand", 6.7], ["Gujarat", 6.3], ["India", 4.1], ["Jharkhand", 2.3], ["Jammu and Kashmir", 1.6], ["Bihar", 0.9]];
  const H = 56, x0 = 168, step = 27;
  return (
    <svg viewBox={`0 0 420 ${rows.length * H + 4}`} className="w-full h-auto" role="img" aria-label={rows.map(([n, v]) => `${n} ${v} years`).join(", ")}>
      {rows.map(([n, v], r) => {
        const hl = n === "India", y = r * H + 6;
        return (
          <g key={n}>
            <clipPath id={`cake-${r}`}><rect x={x0} y={y - 4} width={Math.floor(v) * step + 3 + (v - Math.floor(v)) * 24} height={H} /></clipPath>
            {hl && <rect x={0} y={y - 7} width={420} height={H - 2} rx={4} fill="#fff" />}
            <text x={8} y={y + 29} className={plex} fontSize={17} fontWeight={hl ? 600 : 400} fill={INK}>{n}</text>
            <g clipPath={`url(#cake-${r})`}>
              {Array.from({ length: Math.ceil(v) }).map((_, i) => (
                <g key={i} transform={`translate(${x0 + i * step} ${y})`}>
                  <path d="M15 0C18 4 18.500 6.500 15 8.500C11.500 6.500 12 4 15 0Z" fill={hl ? "var(--hl)" : "var(--mid)"} />
                  <rect x={13.500} y={8.500} width={3} height={8} fill="var(--mid)" />
                  <path d="M3 24Q3 16 10 16H20Q27 16 27 24V26H3Z" fill={hl ? "var(--hl)" : "var(--soft)"} />
                  <path d="M3 25H27V37Q27 39 25 39H5Q3 39 3 37Z" fill={hl ? "var(--hl)" : "var(--strong)"} />
                  <path d="M3 27Q7 32 11 27T19 27T27 27" fill="none" stroke="#fff" strokeWidth={2} />
                </g>
              ))}
            </g>
            <text x={413} y={y + 32} textAnchor="end" className={head} fontSize={27} fill={INK}>{v}</text>
          </g>
        );
      })}
    </svg>
  );
}
