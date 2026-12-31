import { Bars, Columns, Facts, Ladder, Timeline, type PlateSpec } from "./kit";

export const meta = {
  title: "How fast technology moves, in fifteen charts",
  intro: "Chips, storage, networks and AI models, measured against where each of them started.",
};

const APOLLO = [
  { what: "Working memory", then: "4 KB", now: "8 GB", times: "20 lakh times" },
  { what: "Storage", then: "72 KB", now: "128 GB", times: "18 lakh times" },
  { what: "Weight", then: "32 kg", now: "0.2 kg", times: "160 times lighter" },
];

// Letters in a password, then the time to try every one of that length at 1,38,675 guesses a second
const GUESS: [number, string][] = [
  [6, "37 minutes"], [7, "16 hours"], [8, "17 days"], [9, "1.2 years"], [10, "32 years"], [11, "840 years"], [12, "21,800 years"],
];

// GB used in an hour. Squares share one corner and their area is to scale
const HOUR: { gb: number; name: string; show: string; fill: string; ink: string }[] = [
  { gb: 7, name: "4K film", show: "7 GB", fill: "var(--deep)", ink: "#fff" },
  { gb: 3, name: "HD film", show: "3 GB", fill: "var(--strong)", ink: "#fff" },
  { gb: 1.5, name: "Video call", show: "1.5 GB", fill: "var(--soft)", ink: "var(--ink)" },
  { gb: 0.7, name: "SD film", show: "0.7 GB", fill: "#fff", ink: "var(--ink)" },
  { gb: 0.15, name: "Music", show: "0.15", fill: "var(--hl)", ink: "#fff" },
];
const side = (gb: number) => Math.sqrt(gb / 7) * 340;

const BYTES: [string, string, string, string][] = [
  ["ZB", "Zettabyte", "34 months of mobile data", "for the whole of India"],
  ["EB", "Exabyte", "25 hours of mobile data", "for the whole of India"],
  ["PB", "Petabyte", "90 seconds of mobile data", "for the whole of India"],
  ["TB", "Terabyte", "34 months of mobile data", "for one Indian user"],
  ["GB", "Gigabyte", "20 minutes of HD film", ""],
  ["MB", "Megabyte", "10 lakh letters, a book", "of 500 pages"],
  ["KB", "Kilobyte", "1,000 letters,", "a few paragraphs"],
  ["B", "Byte", "One English letter", ""],
];

// Months since the launch on 1 October 2022, users in crore
const FIVE_G: { m: number; v: number; a: string; b: string }[] = [
  { m: 0, v: 0, a: "Oct", b: "2022" },
  { m: 29.7, v: 25, a: "Mar", b: "2025" },
  { m: 39.5, v: 40, a: "Jan", b: "2026" },
  { m: 48.2, v: 55, a: "Oct", b: "2026" },
];

const PHONES: { name: string; year: string; m: number; keys: boolean }[] = [
  { name: "Nokia 1100", year: "2003", m: 250, keys: true },
  { name: "Nokia 1110", year: "2005", m: 250, keys: true },
  { name: "iPhone 6, 6 Plus", year: "2014", m: 222.4, keys: false },
  { name: "Nokia 105 series", year: "2013", m: 200, keys: true },
  { name: "iPhone 6S, 6S Plus", year: "2015", m: 173.8, keys: false },
  { name: "iPhone 5S", year: "2013", m: 163.7, keys: false },
];

export const plates: PlateSpec[] = [
  {
    topic: "Adoption",
    wide: true,
    title: "ChatGPT reached 100 million users in two months",
    deck: "Time each service took to reach 100 million monthly users.",
    takeaway: "Facebook needed four and a half years. Threads later did it in five days, helped by Instagram's existing users.",
    source: "UBS analysis of Similarweb and Sensor Tower data, reported by Reuters in February 2023.",
    visual: (
      <Bars
        unit="Months to 100 million users"
        rows={[
          { label: "Facebook", value: 54, display: "54" },
          { label: "WhatsApp", value: 42, display: "42" },
          { label: "Instagram", value: 30, display: "30" },
          { label: "TikTok", value: 9, display: "9" },
          { label: "ChatGPT", value: 2, display: "2", hl: true },
        ]}
      />
    ),
  },
  {
    topic: "Transistors",
    title: "From 2,300 transistors to 134 billion",
    deck: "Transistors on one processor chip. Each step up the scale is ten times more.",
    takeaway: "The count has risen about 5.8 crore times in 52 years. That is Moore's Law at work.",
    source: "Intel and Apple product data.",
    visual: (
      <Columns
        log
        floor={300}
        height={180}
        unit="Transistors per chip, log scale"
        items={[
          { label: "1971", sub: "Intel 4004", value: 2300, display: "2,300" },
          { label: "1978", sub: "Intel 8086", value: 29000, display: "29,000" },
          { label: "1989", sub: "Intel 486", value: 1.2e6, display: "12 lakh" },
          { label: "2000", sub: "Pentium 4", value: 42e6, display: "4.2 crore" },
          { label: "2006", sub: "Core 2 Duo", value: 291e6, display: "29 crore" },
          { label: "2020", sub: "Apple M1", value: 16e9, display: "1,600 crore" },
          { label: "2023", sub: "M2 Ultra", value: 134e9, display: "13,400 crore", hl: true },
        ]}
      />
    ),
  },
  {
    topic: "Storage",
    title: "A card the size of a fingernail holds 6.9 lakh floppy disks",
    deck: "Capacity of everyday storage formats. Each step up the scale is ten times more.",
    takeaway: "A 1.44 MB floppy cannot hold one photo from a modern phone. A 1 TB microSD card holds about 2.5 lakh of them.",
    source: "Format specifications: ISO, DVD Forum, Blu-ray Disc Association, SD Association.",
    visual: (
      <Columns
        log
        floor={0.3}
        height={170}
        unit="Capacity, log scale"
        items={[
          { label: "Floppy", sub: "1987", value: 1.44, display: "1.44 MB" },
          { label: "CD", sub: "1982", value: 700, display: "700 MB" },
          { label: "DVD", sub: "1996", value: 4700, display: "4.7 GB" },
          { label: "Blu-ray", sub: "2006", value: 25000, display: "25 GB" },
          { label: "microSD", sub: "2019", value: 1e6, display: "1 TB", hl: true },
        ]}
      />
    ),
  },
  {
    topic: "Moon computer",
    title: "Your phone has 20 lakh times the memory of Apollo's computer",
    deck: "The Apollo Guidance Computer of 1969 next to an ordinary smartphone.",
    takeaway: "The computer that landed people on the Moon ran at about 2 MHz and weighed as much as a ten year old child.",
    source: "NASA; MIT Instrumentation Laboratory.",
    visual: (
      <table className="w-full font-plex text-[13px] text-navy">
        <thead>
          <tr className="text-left text-[11px] text-muted">
            <th className="font-medium pb-2" />
            <th className="font-medium pb-2">Apollo, 1969</th>
            <th className="font-medium pb-2">Phone today</th>
            <th className="font-medium pb-2 text-right">Change</th>
          </tr>
        </thead>
        <tbody>
          {APOLLO.map((r) => (
            <tr key={r.what} className="border-t border-white">
              <td className="py-2.5 pr-2 text-muted">{r.what}</td>
              <td className="py-2.5 pr-2 font-playfair text-[15px] sm:text-[17px] font-bold whitespace-nowrap">{r.then}</td>
              <td className="py-2.5 pr-2 font-playfair text-[15px] sm:text-[17px] font-bold whitespace-nowrap">{r.now}</td>
              <td className="py-2.5 text-right">
                <span className="inline-block rounded-full bg-[var(--hl)] px-2.5 py-0.5 text-[12px] sm:text-[13px] text-white font-semibold whitespace-nowrap">{r.times}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    ),
  },
  {
    topic: "Nanometres",
    title: "Two nanometres is 40,000 times thinner than a hair",
    deck: "Sizes of small things in nanometres. Each step down the scale is ten times smaller.",
    takeaway: "Chip names such as 2 nm are labels for a generation. The actual parts on the chip are larger, yet still far smaller than a virus.",
    source: "US National Human Genome Research Institute; IEEE International Roadmap for Devices and Systems.",
    visual: (
      <Ladder
        log
        top="max"
        min={0.1}
        max={200000}
        height={330}
        items={[
          { label: "Human hair, width", value: 80000, display: "80,000 nm" },
          { label: "Red blood cell", value: 7000, display: "7,000 nm" },
          { label: "Coronavirus", value: 100, display: "100 nm" },
          { label: "Newest chip generation, by name", value: 2, display: "2 nm", hl: true },
          { label: "Silicon atom", value: 0.2, display: "0.2 nm" },
        ]}
      />
    ),
  },
  {
    topic: "AI milestones",
    wide: true,
    title: "Seven decades from Turing's test to ChatGPT",
    deck: "Moments when machines did something people thought was years away.",
    takeaway: "Six of these eight milestones fall after 2010, when large datasets and graphics chips made deep learning practical.",
    source: "Published papers and company announcements: Turing (1950), IBM, Krizhevsky and others (2012), DeepMind, Vaswani and others (2017), OpenAI.",
    visual: (
      <Timeline
        items={[
          { when: "1950", title: "Alan Turing proposes the imitation game" },
          { when: "1997", title: "Deep Blue beats world chess champion Garry Kasparov" },
          { when: "2011", title: "IBM Watson wins the quiz show Jeopardy!" },
          { when: "2012", title: "AlexNet wins ImageNet and deep learning takes off" },
          { when: "2016", title: "AlphaGo beats Lee Sedol at Go" },
          { when: "2017", title: "The Transformer design is published" },
          { when: "2020", title: "AlphaFold 2 predicts protein structures" },
          { when: "2022", title: "ChatGPT is released", hl: true },
        ]}
      />
    ),
  },
  {
    topic: "Model size",
    title: "AI models grew 2,900 times in eight years",
    deck: "Parameters in well known AI models. Each step up the scale is ten times more.",
    takeaway: "AlexNet had 6 crore parameters in 2012. GPT-3 had 17,500 crore in 2020. Makers of later models have mostly stopped publishing the count.",
    source: "Krizhevsky and others (2012); Devlin and others (2018); OpenAI (2019, 2020).",
    visual: (
      <Columns
        log
        floor={6e6}
        height={170}
        unit="Parameters, log scale"
        items={[
          { label: "AlexNet", sub: "2012", value: 60e6, display: "6 crore" },
          { label: "BERT large", sub: "2018", value: 340e6, display: "34 crore" },
          { label: "GPT-2", sub: "2019", value: 1.5e9, display: "150 crore" },
          { label: "GPT-3", sub: "2020", value: 175e9, display: "17,500 crore", hl: true },
        ]}
      />
    ),
  },
  {
    topic: "Electricity",
    title: "Data centres use 1.5% of the world's electricity",
    deck: "Electricity used by data centres worldwide, measured and projected.",
    takeaway: "The IEA expects demand to more than double by 2030, to slightly more than Japan uses today.",
    source: "International Energy Agency, Energy and AI (2025).",
    visual: (
      <div className="flex flex-col gap-5">
        <Columns
          height={140}
          unit="Terawatt-hours a year"
          items={[
            { label: "2024", value: 415, display: "415" },
            { label: "2030", sub: "projected", value: 945, display: "945", hl: true },
          ]}
        />
        <Facts
          items={[
            { value: "1.5%", label: "of world electricity use in 2024" },
            { value: "Just under 3%", label: "projected share in 2030", hl: true },
          ]}
        />
      </div>
    ),
  },
  {
    topic: "Mobile networks",
    title: "A film that took 39 days on 2G takes under 2 seconds on 5G",
    deck: "Time to download a 4 GB film at the top design speed of each generation.",
    takeaway: "These are peak speeds on paper and real networks are slower. From 2G to 5G the top speed rose about 20 lakh times.",
    source: "GSM and ITU specifications: IMT-2000, IMT-Advanced and IMT-2020 peak data rates.",
    visual: (
      <Timeline
        whenWidth={40}
        items={[
          { when: "2G", title: "39 days", text: "Launched 1991. Top speed 9.6 kbps." },
          { when: "3G", title: "4.4 hours", text: "Launched 2001. Top speed 2 Mbps." },
          { when: "4G", title: "32 seconds", text: "Launched 2009. Top speed 1 Gbps." },
          { when: "5G", title: "1.6 seconds", text: "Launched 2019. Top speed 20 Gbps.", hl: true },
        ]}
      />
    ),
  },
  {
    topic: "Internet",
    title: "6 billion people are online. 2.2 billion are not.",
    deck: "Share of people who used the Internet in 2025.",
    takeaway: "Income is the widest gap. In high income countries 94% of people are online. In low income countries 23% are.",
    source: "International Telecommunication Union, Facts and Figures 2025.",
    visual: (
      <Bars
        max={100}
        unit="Per cent using the Internet"
        rows={[
          { label: "World", value: 74, display: "74%" },
          { label: "High income countries", value: 94, display: "94%" },
          { label: "Low income countries", value: 23, display: "23%", hl: true },
          { label: "Urban areas", value: 85, display: "85%" },
          { label: "Rural areas", value: 58, display: "58%" },
          { label: "Men", value: 77, display: "77%" },
          { label: "Women", value: 71, display: "71%" },
        ]}
      />
    ),
  },
  {
    topic: "Passwords",
    title: "Each extra letter makes a password 26 times harder to guess",
    deck: "Time to try every password made only of small letters, by length.",
    takeaway: "This holds for random letters only. Common words and leaked passwords are tried first and fall much sooner.",
    source: "Hive Systems Password Table 2026: 1,38,675 guesses a second on rented graphics cards, against bcrypt with work factor 10. Times worked out by SankhyaIQ.",
    visual: (
      <svg viewBox="0 0 360 336" className="w-full h-auto font-plex" role="img" aria-label="6 letters 37 minutes, 7 letters 16 hours, 8 letters 17 days, 9 letters 1.2 years, 10 letters 32 years, 11 letters 840 years, 12 letters 21,800 years">
        {GUESS.map(([n, t], i) => {
          const last = i === GUESS.length - 1;
          const y = 4 + i * 48;
          return (
            <g key={n}>
              <rect x={1} y={y} width={22 + n * 15.4} height={38} rx={8} fill={last ? "var(--hl)" : "#fff"} stroke={last ? "var(--hl)" : "var(--mid)"} strokeWidth={1.5} />
              {Array.from({ length: n }).map((_, k) => (
                <circle key={k} cx={19 + k * 15.4} cy={y + 19} r={5} fill={last ? "#fff" : "var(--strong)"} />
              ))}
              <text x={30 + n * 15.4} y={y + 25} fontSize={15} fill="var(--muted)">{n}</text>
              <text x={359} y={y + 25} fontSize={18} fontWeight={600} textAnchor="end" fill="var(--ink)">{t}</text>
            </g>
          );
        })}
      </svg>
    ),
  },
  {
    topic: "Data in an hour",
    title: "An hour of 4K film uses as much data as 46 hours of music",
    deck: "Data used in one hour. The area of each square is to scale.",
    takeaway: "The average Indian data user gets through 29 GB a month. That is about ten hours of HD film.",
    source: "Telstra support page on data use, upper figures: music at high quality, video call between two people. TRAI for the monthly average, July to September 2026.",
    visual: (
      <svg viewBox="0 0 342 342" className="w-full h-auto font-plex max-w-[470px] mx-auto block" role="img" aria-label="Data used in one hour: 4K film 7 GB, HD film 3 GB, video call 1.5 GB, SD film 0.7 GB, music 0.15 GB">
        {HOUR.map((h) => {
          const a = side(h.gb);
          const small = h.gb < 2;
          return (
            <g key={h.name}>
              <rect x={1} y={341 - a} width={a} height={a} rx={h.gb > 1 ? 6 : 4} fill={h.fill} stroke="#fff" strokeWidth={2} />
              <text x={h.gb < 0.5 ? 6 : 10} y={341 - a + (small ? 20 : 28)} fontSize={h.gb < 0.5 ? 14 : small ? 16 : 18} fontWeight={600} fill={h.ink}>{h.name}</text>
              <text x={h.gb < 0.5 ? 6 : 10} y={341 - a + (h.gb > 2 ? 56 : 39)} fontSize={h.gb > 2 ? 25 : h.gb < 0.5 ? 14 : 15.5} fontWeight={h.gb > 2 ? 600 : 400} fill={h.ink}>{h.show}</text>
            </g>
          );
        })}
      </svg>
    ),
  },
  {
    topic: "Bytes",
    title: "One zettabyte is 34 months of mobile data for all of India",
    deck: "Units of data with an everyday size for each. Every step up is 1,000 times bigger.",
    takeaway: "Indian mobile networks carried 88,785 petabytes in July to September 2026. That is close to one exabyte a day.",
    source: "TRAI, quarter ending September 2026, for mobile data. HD film at 3 GB an hour from Telstra. A printed page is taken as 2,000 letters. Worked out by SankhyaIQ.",
    visual: (
      <svg viewBox="0 0 360 434" className="w-full h-auto font-plex" role="img" aria-label="Steps from one byte, a single letter, to one zettabyte, 34 months of mobile data for the whole of India">
        {BYTES.map(([u, name, a, b], i) => {
          const step = 8 - i;
          const y = 1 + i * 54.5;
          return (
            <g key={u}>
              <rect x={0} y={y} width={36 + step * 11} height={50} rx={4} fill={i === 0 ? "var(--hl)" : i < 4 ? "var(--deep)" : "var(--strong)"} />
              <text x={26 + step * 11} y={y + 33} fontSize={22} fontWeight={600} textAnchor="end" fill="#fff">{u}</text>
              <text x={138} y={y + (b ? 13 : 22)} fontSize={14.5} fontWeight={600} fill="var(--ink)">{name}</text>
              <text x={138} y={y + (b ? 30 : 39)} fontSize={14.5} fill="var(--muted)">{a}</text>
              {b && <text x={138} y={y + 47} fontSize={14.5} fill="var(--muted)">{b}</text>}
            </g>
          );
        })}
      </svg>
    ),
  },
  {
    topic: "5G in India",
    title: "5G went from launch to 55 crore Indian users in four years",
    deck: "People using 5G in India since the launch on 1 October 2022, in crore.",
    takeaway: "The first 25 crore users took about 30 months. The next 30 crore took about 19.",
    source: "Ministry of Communications: Press Information Bureau, 21 March 2025, then the minister's statements in January 2026 and on 8 October 2026 (RCR Wireless, YourStory).",
    visual: (
      <svg viewBox="0 0 360 370" className="w-full h-auto font-plex" role="img" aria-label="5G users in India: launch in October 2022, 25 crore in March 2025, 40 crore in January 2026, 55 crore in October 2026">
        <g fill="none" stroke="var(--soft)" strokeWidth={7} strokeLinecap="round">
          {[26, 50, 74].map((r) => (
            <path key={r} d={`M${96 - r * 0.72} ${96 + r * 0.72}A${r} ${r} 0 0 1 ${96 - r * 0.72} ${96 - r * 0.72}M${96 + r * 0.72} ${96 - r * 0.72}A${r} ${r} 0 0 1 ${96 + r * 0.72} ${96 + r * 0.72}`} />
          ))}
        </g>
        <path d="M96 96L70 322M96 96L122 322M89 158h14M82 216h28M75 274h42M89 158l21 58M103 158l-21 58M82 216l35 58M110 216l-35 58" fill="none" stroke="var(--mid)" strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" />
        <circle cx={96} cy={96} r={9} fill="var(--strong)" />
        {FIVE_G.map((d) => {
          const x = 22 + (d.m / 48.2) * 312;
          const h = d.v * 5.2;
          const last = d.v === 55;
          return (
            <g key={d.m}>
              {d.v > 0 && <rect x={x - 21} y={324 - h} width={42} height={h} rx={5} fill={last ? "var(--hl)" : "var(--strong)"} />}
              {d.v > 0 && <text x={x} y={324 - h - 10} fontSize={27} fontWeight={700} textAnchor="middle" fill="var(--ink)" className="font-playfair">{d.v}</text>}
              <text x={x} y={347} fontSize={15} textAnchor="middle" fill="var(--ink)">{d.a}</text>
              <text x={x} y={365} fontSize={15} textAnchor="middle" fill="var(--muted)">{d.b}</text>
            </g>
          );
        })}
        <line x1={0} x2={360} y1={325} y2={325} stroke="var(--ink)" strokeWidth={2} />
      </svg>
    ),
  },
  {
    topic: "Phones",
    title: "Two simple Nokia phones hold the sales record at 250 million each",
    deck: "The six best selling phone models ever. One small phone stands for 10 million sold.",
    takeaway: "No touch screen phone has passed them. The list counts an iPhone and its Plus version as one model.",
    source: "Wikipedia, List of best-selling mobile phones, December 2026. Years show when each phone came out.",
    visual: (
      <svg viewBox="0 0 360 354" className="w-full h-auto font-plex max-w-[560px] mx-auto block" role="img" aria-label={PHONES.map((p) => `${p.name} ${p.m} million`).join(", ")}>
        {PHONES.map((p, i) => {
          const y = i * 60;
          const top = p.m === 250;
          const n = Math.ceil(p.m / 10);
          return (
            <g key={p.name}>
              <text x={1} y={y + 16} fontSize={15.5} fontWeight={600} fill="var(--ink)">{p.name}<tspan fontWeight={400} fill="var(--muted)">{`  ${p.year}`}</tspan></text>
              <text x={359} y={y + 16} fontSize={15.5} fontWeight={600} textAnchor="end" fill="var(--ink)">{p.m} million</text>
              <defs><clipPath id={`ph-${i}`}><rect x={0} y={y + 22} width={(p.m / 10) * 14.4} height={30} /></clipPath></defs>
              <g clipPath={`url(#ph-${i})`}>
                {Array.from({ length: n }).map((_, k) => (
                  <g key={k} transform={`translate(${1 + k * 14.4} ${y + 24})`}>
                    <rect width={11.6} height={24} rx={p.keys ? 3 : 2} fill={top ? "var(--hl)" : p.keys ? "var(--strong)" : "var(--mid)"} />
                    <rect x={2} y={2.6} width={7.6} height={p.keys ? 8 : 18} rx={0.8} fill="#fff" />
                    {p.keys && [13, 16.2, 19.4].map((q) => <path key={q} d={`M2.4 ${q}h1.8M4.9 ${q}h1.8M7.4 ${q}h1.8`} stroke="#fff" strokeWidth={1.6} />)}
                  </g>
                ))}
              </g>
            </g>
          );
        })}
      </svg>
    ),
  },
];
