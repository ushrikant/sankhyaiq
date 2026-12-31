import { Bars, Columns, Facts, Legend, Timeline, Waffle, type PlateSpec } from "./kit";

export const meta = {
  title: "Where the money goes, in fifteen charts",
  intro: "The Union Budget, the stock market, the rupee and the arithmetic of saving, each on one plate.",
};

// Rs 10,000 invested every month at an assumed 12% a year, compounded monthly. Values in Rs lakh.
const SIP = [
  { years: 10, invested: 12, value: 23.0, display: "Rs 23.0 lakh" },
  { years: 20, invested: 24, value: 98.9, display: "Rs 98.9 lakh" },
  { years: 30, invested: 36, value: 349.5, display: "Rs 3.49 crore" },
];

const UNITS = [
  { indian: "1 lakh", figure: "1,00,000", world: "100 thousand" },
  { indian: "10 lakh", figure: "10,00,000", world: "1 million" },
  { indian: "1 crore", figure: "1,00,00,000", world: "10 million" },
  { indian: "100 crore", figure: "1,00,00,00,000", world: "1 billion" },
  { indian: "1 lakh crore", figure: "10,00,00,00,00,000", world: "1 trillion" },
];

// ─── Drawings used by numbers 11 to 15 ──────────────────────────────────────

const ink = "var(--ink)";
const muted = "var(--muted)";

// Rs 50 lakh for 20 years at 8.5% a year. The equal monthly payment is P r / (1 - (1 + r)^-n) = Rs 43,391
const LOAN = { principal: 5000000, months: 240, r: 0.085 / 12 };
const EMI = (LOAN.principal * LOAN.r) / (1 - Math.pow(1 + LOAN.r, -LOAN.months));
const LOAN_BRICKS = Math.round((LOAN.principal / EMI)); // payments that go to the loan itself: 115 of 240

// A house of 240 bricks: 18 across and 14 down, less a door of 12
function HouseOfPayments() {
  const bricks: { c: number; r: number }[] = [];
  for (let r = 13; r >= 0; r--) for (let c = 0; c < 18; c++) if (!(r >= 8 && (c === 8 || c === 9))) bricks.push({ c, r });
  return (
    <svg viewBox="0 0 420 392" className="w-full h-auto" role="img" aria-label="A house of 240 bricks, one for each monthly payment. 125 bricks go to interest and 115 to the loan itself">
      <rect x={300} y={34} width={30} height={60} fill="var(--mid)" />
      <polygon points="14,122 210,14 406,122" fill="var(--deep)" />
      <text x={210} y={82} textAnchor="middle" fontSize={27} fontWeight={600} fill="#fff">Rs 1.04 crore</text>
      <text x={210} y={105} textAnchor="middle" fontSize={15} fill="#fff">paid in 20 years</text>
      {bricks.map((b, i) => (
        <rect key={i} x={39 + b.c * 19 + 0.8} y={126 + b.r * 14 + 0.8} width={17.4} height={12.4} rx={1.6} fill={i < LOAN_BRICKS ? "var(--strong)" : "var(--hl)"} />
      ))}
      <rect x={193} y={241} width={34} height={81} rx={2} fill="var(--soft)" />
      <circle cx={220} cy={283} r={2.6} fill="var(--deep)" />
      <line x1={8} x2={412} y1={323.5} y2={323.5} stroke="var(--deep)" strokeWidth={3} strokeLinecap="round" />
      <rect x={39} y={341} width={17} height={13} rx={2} fill="var(--hl)" />
      <text x={64} y={353} fontSize={16} fill={ink}><tspan fontWeight={600}>125</tspan> bricks of interest, Rs 54.1 lakh</text>
      <rect x={39} y={367} width={17} height={13} rx={2} fill="var(--strong)" />
      <text x={64} y={379} fontSize={16} fill={ink}><tspan fontWeight={600}>115</tspan> bricks of loan, Rs 50 lakh</text>
    </svg>
  );
}

// Household Consumption Expenditure Survey 2023-24, share of monthly spending per person in %: village, town
const SPEND = [
  { n: "Food", a: 47.04, b: 39.68 },
  { n: "Travel", a: 7.59, b: 8.46 },
  { n: "Health", a: 6.83, b: 5.85 },
  { n: "Clothes, shoes", a: 6.63, b: 5.66 },
  { n: "Durable goods", a: 6.48, b: 6.87 },
  { n: "Fuel and light", a: 6.11, b: 5.59 },
  { n: "Education", a: 3.24, b: 5.97 },
  { n: "Rent", a: 0.56, b: 6.58, hl: true },
  { n: "All else", a: 15.52, b: 15.34 },
];

function HundredRupees() {
  const k = 4.7, gap = 4;
  let ya = 44, yb = 44;
  const rows = SPEND.map((s) => {
    const o = { ...s, ya, yb, ha: s.a * k, hb: s.b * k };
    ya += o.ha + gap;
    yb += o.hb + gap;
    return o;
  });
  const show = (v: number) => (v >= 10 ? Math.round(v) : (Math.round(v * 10 + 1e-6) / 10).toFixed(1));
  return (
    <svg viewBox="0 0 360 548" className="w-full h-auto" role="img" aria-label={SPEND.map((s) => `${s.n}: Rs ${s.a} in a village and Rs ${s.b} in a town`).join(", ")}>
      <text x={36} y={16} textAnchor="middle" fontSize={16} fontWeight={600} fill={ink}>Village</text>
      <text x={324} y={16} textAnchor="middle" fontSize={16} fontWeight={600} fill={ink}>Town</text>
      <text x={36} y={34} textAnchor="middle" fontSize={14} fill={muted}>Rs 100</text>
      <text x={324} y={34} textAnchor="middle" fontSize={14} fill={muted}>Rs 100</text>
      {rows.map((r) => {
        const mid = (r.ya + r.ha / 2 + r.yb + r.hb / 2) / 2;
        const bar = r.hl ? "var(--hl)" : r.n === "Food" ? "var(--deep)" : "var(--strong)";
        return (
          <g key={r.n}>
            <path d={`M72 ${r.ya}C150 ${r.ya} 210 ${r.yb} 288 ${r.yb}V${r.yb + r.hb}C210 ${r.yb + r.hb} 150 ${r.ya + r.ha} 72 ${r.ya + r.ha}Z`} fill={r.hl ? "var(--hl)" : "var(--soft)"} opacity={r.hl ? 0.28 : 0.42} />
            <rect x={0} y={r.ya} width={72} height={r.ha} rx={2} fill={bar} />
            <rect x={288} y={r.yb} width={72} height={r.hb} rx={2} fill={bar} />
            <text x={180} y={mid + 5.5} textAnchor="middle" fontSize={r.n === "Food" ? 24 : 15} fontWeight={600} fill={ink}>{r.n}</text>
            {r.ha > 12 ? (
              <text x={36} y={r.ya + r.ha / 2 + (r.a > 40 ? 10 : 5.4)} textAnchor="middle" fontSize={r.a > 40 ? 30 : 15} fontWeight={600} fill="#fff">{show(r.a)}</text>
            ) : (
              <text x={78} y={r.ya + r.ha / 2 + 5} fontSize={15} fontWeight={600} fill={ink}>{show(r.a)}</text>
            )}
            <text x={324} y={r.yb + r.hb / 2 + (r.b > 30 ? 10 : 5.4)} textAnchor="middle" fontSize={r.b > 30 ? 30 : 15} fontWeight={600} fill="#fff">{show(r.b)}</text>
          </g>
        );
      })}
    </svg>
  );
}

// Consumer price index of India (World Bank, 2010 = 100) divided by its 1960 value of 2.52749
const PRICES = [
  { y: 1960, v: 1 }, { y: 1970, v: 1.82 }, { y: 1980, v: 3.85 }, { y: 1990, v: 9.08 },
  { y: 2000, v: 21.499 }, { y: 2010, v: 39.57 }, { y: 2020, v: 72.4 }, { y: 2025, v: 92.21, hl: true },
];

function CoinPiles() {
  return (
    <svg viewBox="0 0 440 322" className="w-full h-auto" role="img" aria-label={PRICES.map((p) => `${p.y}: Rs ${Math.floor(p.v + 0.5)}`).join(", ")}>
      {PRICES.map((p, i) => {
        const n = Math.floor(p.v + 0.5);
        const x = 27 + i * 55;
        const left = Math.ceil(n / 2);
        const top = 290 - left * 5.2;
        return (
          <g key={p.y}>
            {Array.from({ length: n }, (_, j) => {
              const side = j < left ? 0 : 1;
              const h = side ? j - left : j;
              return <rect key={j} x={n === 1 ? x - 11 : side ? x + 1 : x - 23} y={290 - (h + 1) * 5.2} width={22} height={4.5} rx={2.1} fill={p.hl ? "var(--hl)" : j % 2 ? "var(--mid)" : "var(--strong)"} opacity={p.hl && j % 2 ? 0.78 : 1} />;
            })}
            <text x={x} y={top - 9} textAnchor="middle" fontSize={17} fontWeight={600} fill={ink}>{p.hl ? `Rs ${n}` : n}</text>
            <text x={x} y={314} textAnchor="middle" fontSize={16} fill={p.hl ? ink : muted} fontWeight={p.hl ? 600 : 400}>{p.y}</text>
          </g>
        );
      })}
      <line x1={0} x2={440} y1={292} y2={292} stroke={ink} strokeWidth={1.6} />
    </svg>
  );
}

// Reserve Bank of India, exports of select commodities to principal countries, 2025-26, share of the total in %
const BUYERS = [
  { n: "Iron ore", c: "China", v: 93, hl: true, d: "M3 17l2-8 6-5 7 3 3 8-4 5H6zM5 9l6 4 7-6M11 13l-1 7" },
  { n: "Carpets", c: "US", v: 56.6, d: "M4 6h16v12H4zM12 8.200l5 3.800-5 3.800-5-3.800zM4 7.500H1.500M4 10.500H1.500M4 13.500H1.500M4 16.500H1.500M20 7.500h2.500M20 10.500h2.500M20 13.500h2.500M20 16.500h2.500" },
  { n: "Jewellery", c: "UAE", v: 30.7, d: "M6 4h12l4 6-10 11L2 10zM2 10h20M8 10l4 11 4-11-4-6z" },
  { n: "Clothes", c: "US", v: 30.5, d: "M8 3L2 7l3 5 2-1v10h10V11l2 1 3-5-6-4c-1 3-7 3-8 0z" },
  { n: "Medicines", c: "US", v: 30.4, d: "M5 12.500l7.500-7.500a4.500 4.500 0 0 1 6.400 6.400l-7.500 7.500a4.500 4.500 0 0 1-6.400-6.400zM8.800 8.800l6.400 6.400" },
  { n: "Seafood", c: "US", v: 27.2, d: "M2 12c4-7 12-7 16 0-4 7-12 7-16 0zM17 12l5-5v10zM6.500 11h.1M10 8c2 3 2 5 0 8" },
  { n: "Tea", c: "UAE", v: 19.6, d: "M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10h2a2.500 2.500 0 0 1 0 5h-2M8 3v3M13 3v3" },
  { n: "Coffee", c: "Italy", v: 16.4, d: "M12 3c5 0 8 4 8 9s-3 9-8 9-8-4-8-9 3-9 8-9zM13 3c-4 5 3 8-2 18" },
];

function BuyerRings() {
  const R = 40;
  const L = 2 * Math.PI * R;
  return (
    <svg viewBox="0 0 440 342" className="w-full h-auto" role="img" aria-label={BUYERS.map((b) => `${b.n}: ${b.c} ${b.v}%`).join(", ")}>
      {BUYERS.map((b, i) => {
        const x = 55 + (i % 4) * 110;
        const y = 54 + Math.floor(i / 4) * 176;
        return (
          <g key={b.n}>
            <circle cx={x} cy={y} r={R} fill="#fff" stroke="var(--pale)" strokeWidth={13} />
            <circle cx={x} cy={y} r={R} fill="none" stroke={b.hl ? "var(--hl)" : "var(--strong)"} strokeWidth={13} strokeDasharray={`${(b.v / 100) * L} ${L}`} transform={`rotate(-90 ${x} ${y})`} />
            <path d={b.d} transform={`translate(${x - 21} ${y - 21}) scale(1.75)`} fill="none" stroke="var(--deep)" strokeWidth={1.25} strokeLinejoin="round" strokeLinecap="round" />
            <text x={x} y={y + 71} textAnchor="middle" fontSize={16} fill={ink}>{b.n}</text>
            <text x={x} y={y + 93} textAnchor="middle" fontSize={18} fontWeight={600} fill={ink}>{b.c} {Math.round(b.v)}%</text>
          </g>
        );
      })}
    </svg>
  );
}

// Demat accounts at the end of March, in crore
const DEMAT = [{ y: 2022, v: 8.97 }, { y: 2023, v: 11.44 }, { y: 2024, v: 15.13 }, { y: 2025, v: 19.24, hl: true }, { y: 2026, v: 22.5 }];

function DematSteps() {
  const y = (v: number) => 292 - v * 11.4;
  return (
    <svg viewBox="0 0 420 330" className="w-full h-auto" role="img" aria-label={DEMAT.map((d) => `March ${d.y}: ${d.v} crore accounts`).join(", ")}>
      {DEMAT.map((d, i) => {
        const x = 8 + i * 84;
        const prev = i ? DEMAT[i - 1].v : 0;
        const add = d.v - prev;
        return (
          <g key={d.y}>
            {i > 0 && <rect x={x} y={y(prev)} width={68} height={292 - y(prev)} fill="var(--pale)" />}
            <rect x={x} y={y(d.v)} width={68} height={y(prev) - y(d.v)} rx={3} fill={d.hl ? "var(--hl)" : i ? "var(--strong)" : "var(--deep)"} />
            {i > 0 && <text x={x + 34} y={(y(prev) + y(d.v)) / 2 + 6} textAnchor="middle" fontSize={17} fontWeight={600} fill="#fff">+{add.toFixed(1)}</text>}
            {i < DEMAT.length - 1 && <line x1={x + 68} x2={x + 84} y1={y(d.v)} y2={y(d.v)} stroke={muted} strokeWidth={1.6} strokeDasharray="3 4" />}
            <text x={x + 34} y={y(d.v) - 9} textAnchor="middle" fontSize={20} fontWeight={600} fill={ink}>{d.v.toFixed(1)}</text>
            <text x={x + 34} y={316} textAnchor="middle" fontSize={16} fill={muted}>{d.y}</text>
          </g>
        );
      })}
      <line x1={0} x2={420} y1={293} y2={293} stroke={ink} strokeWidth={1.6} />
    </svg>
  );
}

export const plates: PlateSpec[] = [
  {
    topic: "Budget receipts",
    wide: true,
    title: "24 paise of every budget rupee is borrowed",
    deck: "Where each rupee of the Union Budget for FY2027 comes from.",
    takeaway: "The budget is Rs 53.47 lakh crore. Taxes bring in 64 paise of each rupee and borrowing is the largest single source.",
    source: "Union Budget for FY2027, Budget at a Glance.",
    visual: (
      <Bars
        unit="Paise per rupee"
        rows={[
          { label: "Borrowings and other liabilities", value: 24, display: "24", hl: true },
          { label: "Income tax", value: 21, display: "21" },
          { label: "Corporation tax", value: 18, display: "18" },
          { label: "GST and other taxes", value: 15, display: "15" },
          { label: "Non-tax receipts", value: 10, display: "10" },
          { label: "Union excise duties", value: 6, display: "6" },
          { label: "Customs", value: 4, display: "4" },
          { label: "Non-debt capital receipts", value: 2, display: "2" },
        ]}
      />
    ),
  },
  {
    topic: "Budget spending",
    title: "Interest takes 20 paise of every rupee spent",
    deck: "Where each rupee of the Union Budget for FY2027 goes.",
    takeaway: "Transfers to states and interest on past borrowing use 42 paise before any scheme is funded.",
    source: "Union Budget for FY2027, Budget at a Glance.",
    visual: (
      <Bars
        unit="Paise per rupee"
        rows={[
          { label: "States' share of taxes", value: 22, display: "22" },
          { label: "Interest payments", value: 20, display: "20", hl: true },
          { label: "Central sector schemes", value: 17, display: "17" },
          { label: "Defence", value: 11, display: "11" },
          { label: "Pensions and other spending", value: 9, display: "9" },
          { label: "Centrally sponsored schemes", value: 8, display: "8" },
          { label: "Finance Commission transfers", value: 7, display: "7" },
          { label: "Major subsidies", value: 6, display: "6" },
        ]}
      />
    ),
  },
  {
    topic: "Sensex",
    title: "From 1,000 to 80,000 in 34 years",
    deck: "The year the BSE Sensex first touched each level.",
    takeaway: "The first 10,000 points took 27 years from the 1979 base of 100. The move from 70,000 to 80,000 took seven months.",
    source: "BSE Ltd. Levels first touched during trading.",
    visual: (
      <Timeline
        items={[
          { when: "1990", title: "1,000" },
          { when: "2006", title: "10,000" },
          { when: "2007", title: "20,000" },
          { when: "2015", title: "30,000" },
          { when: "2019", title: "40,000" },
          { when: "2021", title: "50,000 in January, 60,000 in September" },
          { when: "2023", title: "70,000" },
          { when: "2024", title: "80,000", hl: true },
        ]}
      />
    ),
  },
  {
    topic: "Rule of 72",
    title: "Divide 72 by the interest rate to see when money doubles",
    deck: "Years for a sum to double at each yearly rate of return.",
    takeaway: "The rule is a shortcut. At 8% the exact answer is 9.01 years.",
    source: "Compound interest arithmetic.",
    visual: (
      <Columns
        height={150}
        unit="Years to double"
        items={[
          { label: "4%", value: 18, display: "18" },
          { label: "6%", value: 12, display: "12" },
          { label: "8%", value: 9, display: "9", hl: true },
          { label: "9%", value: 8, display: "8" },
          { label: "12%", value: 6, display: "6" },
          { label: "18%", value: 4, display: "4" },
        ]}
      />
    ),
  },
  {
    topic: "Inflation",
    title: "At 6% inflation, Rs 1 lakh loses half its value in 12 years",
    deck: "What Rs 1 lakh kept as cash will buy in today's money.",
    takeaway: "After 30 years at 6% inflation, Rs 1 lakh buys what Rs 17,411 buys today.",
    source: "Arithmetic, assuming a constant 6% a year.",
    visual: (
      <Columns
        height={150}
        unit="Rupees, in today's purchasing power"
        items={[
          { label: "Today", value: 100000, display: "1,00,000" },
          { label: "10 years", value: 55839, display: "55,839" },
          { label: "20 years", value: 31180, display: "31,180" },
          { label: "30 years", value: 17411, display: "17,411", hl: true },
        ]}
      />
    ),
  },
  {
    topic: "Demonetisation",
    wide: true,
    title: "86% of India's cash was withdrawn in one night",
    deck: "The grid is the value of all currency in circulation on 8 November 2016.",
    takeaway: "Rs 500 and Rs 1,000 notes worth Rs 15.41 lakh crore stopped being legal tender. Rs 15.31 lakh crore of them came back to banks.",
    source: "Reserve Bank of India, Annual Report 2017-18.",
    visual: (
      <div className="flex flex-col gap-5">
        <Waffle
          parts={[
            { label: "Rs 500 and Rs 1,000 notes", value: 86, display: "86%", shade: "hl" },
            { label: "All other notes and coins", value: 14, display: "14%", shade: "soft" },
          ]}
        />
        <Facts
          cols={3}
          items={[
            { value: "15.41 lakh crore", label: "rupees withdrawn" },
            { value: "15.31 lakh crore", label: "rupees returned" },
            { value: "99.3%", label: "of the notes came back", hl: true },
          ]}
        />
      </div>
    ),
  },
  {
    topic: "Gold",
    title: "The Reserve Bank holds about 881 tonnes of gold",
    deck: "Gold held by central banks, mid 2026.",
    takeaway: "India ranks eighth. The United States holds almost as much as Germany, Italy and France combined.",
    source: "World Gold Council, from IMF International Financial Statistics. Rounded.",
    visual: (
      <Bars
        unit="Tonnes"
        rows={[
          { label: "United States", value: 8133, display: "8,133" },
          { label: "Germany", value: 3350, display: "3,350" },
          { label: "Italy", value: 2452, display: "2,452" },
          { label: "France", value: 2437, display: "2,437" },
          { label: "China", value: 2346, display: "2,346" },
          { label: "Russia", value: 2336, display: "2,336" },
          { label: "Switzerland", value: 1040, display: "1,040" },
          { label: "India", value: 881, display: "881", hl: true },
          { label: "Japan", value: 846, display: "846" },
        ]}
      />
    ),
  },
  {
    topic: "Big numbers",
    title: "One lakh crore is one trillion",
    deck: "How Indian number names line up with the ones used abroad.",
    takeaway: "The FY2027 Union Budget of Rs 53.47 lakh crore is Rs 53.47 trillion.",
    source: "Indian and international numbering systems.",
    visual: (
      <table className="w-full font-plex text-[13px] text-navy">
        <thead>
          <tr className="text-left text-[11px] text-muted">
            <th className="font-medium pb-2">Indian</th>
            <th className="font-medium pb-2 text-right">In figures</th>
            <th className="font-medium pb-2 text-right">International</th>
          </tr>
        </thead>
        <tbody>
          {UNITS.map((u, i) => (
            <tr key={u.indian} className="border-t border-white">
              <td className="py-2.5 font-playfair text-[17px] font-bold">{u.indian}</td>
              <td className="py-2.5 text-right tabular-nums text-muted">{u.figure}</td>
              <td className="py-2.5 text-right font-semibold">
                <span className="inline-block rounded-full px-2.5 py-0.5 text-white" style={{ background: i === UNITS.length - 1 ? "var(--hl)" : "var(--strong)" }}>
                  {u.world}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    ),
  },
  {
    topic: "The rupee",
    title: "Eight dates in the life of the rupee",
    deck: "Changes to India's notes, coins and taxes since independence.",
    takeaway: "High value notes have been withdrawn three times: in 1978, 2016 and 2023.",
    source: "Reserve Bank of India; Ministry of Finance.",
    visual: (
      <Timeline
        items={[
          { when: "1957", title: "Decimal coinage: one rupee becomes 100 paise" },
          { when: "1978", title: "Rs 1,000, Rs 5,000 and Rs 10,000 notes withdrawn", hl: true },
          { when: "1996", title: "Mahatma Gandhi series of notes begins" },
          { when: "2010", title: "The rupee gets its own symbol" },
          { when: "2011", title: "The 25 paise coin is withdrawn" },
          { when: "2016", title: "Rs 500 and Rs 1,000 notes withdrawn", hl: true },
          { when: "2017", title: "GST replaces 17 central and state taxes" },
          { when: "2023", title: "The Rs 2,000 note is withdrawn from circulation", hl: true },
        ]}
      />
    ),
  },
  {
    topic: "Compounding",
    title: "Rs 10,000 a month for 30 years",
    deck: "What a monthly investment grows to at an assumed return of 12% a year.",
    takeaway: "In 30 years you put in Rs 36 lakh and the growth adds about Rs 3.13 crore. The 12% return is assumed. Actual returns vary.",
    source: "Arithmetic, 1% a month compounded monthly. An illustration and not investment advice.",
    visual: (
      <div>
        <Legend items={[{ label: "Amount invested", shade: "soft" }, { label: "Growth", shade: "strong" }]} />
        <div className="flex items-end gap-4">
          {SIP.map((s) => (
            <div key={s.years} className="flex-1 flex flex-col items-center" title={`${s.years} years: Rs ${s.value} lakh`}>
              <p className="font-plex text-xs font-semibold text-navy tabular-nums mb-1">{s.display}</p>
              <div className="w-full max-w-[56px] flex flex-col gap-[2px]">
                <span className="rounded-t-[4px] bg-[var(--strong)]" style={{ height: Math.max(2, Math.round(((s.value - s.invested) / 349.5) * 170)) }} />
                <span className="bg-[var(--soft)]" style={{ height: Math.max(2, Math.round((s.invested / 349.5) * 170)) }} />
              </div>
            </div>
          ))}
        </div>
        <div className="flex gap-4 border-t border-[var(--pale)] pt-1.5">
          {SIP.map((s) => (
            <p key={s.years} className="flex-1 text-center font-plex text-[11.5px] text-navy">
              {s.years} years
              <span className="block text-[10.5px] text-muted">Rs {s.invested} lakh invested</span>
            </p>
          ))}
        </div>
      </div>
    ),
  },
  {
    topic: "Home loan",
    title: "A Rs 50 lakh home loan costs Rs 1.04 crore to repay",
    deck: "A loan for 20 years at 8.5% a year. The house has 240 bricks, one for each monthly payment.",
    takeaway: "The payment is Rs 43,391 a month. In the first month Rs 35,417 of it is interest and Rs 7,974 reduces the loan.",
    source: "Worked out by SankhyaIQ with the standard formula for equal monthly payments. The rate is an example.",
    visual: <HouseOfPayments />,
  },
  {
    topic: "Rs 100 of spending",
    title: "Rent takes 56 paise of Rs 100 in a village and Rs 6.58 in a town",
    deck: "How an average person’s spending is divided, out of every Rs 100, in 2023-24.",
    takeaway: "Food takes Rs 47 in a village and Rs 40 in a town. The average is Rs 4,122 a month for each person in villages and Rs 6,996 in towns.",
    source: "Household Consumption Expenditure Survey 2023-24, fact sheet, without items received free.",
    visual: <HundredRupees />,
  },
  {
    topic: "Prices since 1960",
    title: "What cost Rs 1 in 1960 cost Rs 92 in 2025",
    deck: "Price of the same basket of goods, if it cost Rs 1 in 1960. Each coin is one rupee.",
    takeaway: "Prices went up about ten times between 1990 and 2025. That is an average of 6.8% a year.",
    source: "World Bank, consumer price index of India, 1960 to 2025. Rounded to whole rupees.",
    visual: <CoinPiles />,
  },
  {
    topic: "Demat accounts",
    title: "Share market accounts grew from 9 crore to 22.5 crore in four years",
    deck: "Demat accounts at the end of March, in crore. The coloured part is what each year added.",
    takeaway: "The year to March 2025 added the most, 4.1 crore. One person can hold several accounts, so the number of investors is smaller.",
    source: "NSDL and CDSL figures in Business Standard and Deccan Chronicle; SEBI Annual Report 2025-26 for 2026.",
    visual: <DematSteps />,
  },
  {
    topic: "Export buyers",
    wide: true,
    title: "China buys 93% of the iron ore India exports",
    deck: "Eight goods India sold abroad in 2025-26. The coloured part of each ring is the share bought by the country named.",
    takeaway: "The US took more than half of the carpets and about 30% of the clothes and the medicines. Jewellery includes gems.",
    source: "Reserve Bank of India, Handbook of Statistics on Indian Economy, exports to principal countries, 2025-26, provisional.",
    visual: <BuyerRings />,
  },
];
