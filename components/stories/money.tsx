import gdp from "@/data/gdp-per-person.json";
import fx from "@/data/rupee-dollar.json";
import { T } from "@/components/stage/themes";
import { At, Bands, Keys, Name, Plot, Small, Stroke, area, fmt, line, r2, scale } from "@/components/stage/kit";
import StoryPanel from "./StoryPanel";

type P = [number, number];
const near = (s: P[], y: number) => s.reduce((a, b) => (Math.abs(b[0] - y) < Math.abs(a[0] - y) ? b : a));

export function IncomeHill() {
  const I = gdp["India"] as P[], W = gdp["World"].filter((p) => p[0] >= 1850) as P[], C = gdp["China"] as P[];
  const x = scale(1850, 2022, 0, 88), y = scale(0, 20000, 100, 3);
  const L = (s: P[]) => s.map(([a, v]) => [x(a), y(v)] as [number, number]);
  const hover = I.filter((p) => p[0] % 10 === 0 || p[0] === 1947 || p[0] === 2022);
  return (
    <StoryPanel theme={T.mint} title="A flat road for a hundred years, then the climb" deck="Income per person from 1850 to 2022, in 2011 international dollars. The dark hill is India." source="Maddison Project Database 2023, via Our World in Data." note="International dollars adjust for prices across countries and over time. Values before 1950 exist only for some years and are historical estimates.">
      <Keys className="mb-5" items={[{ c: "#12263f", t: "India" }, { c: "#ea580c", t: "China" }, { c: "#2360d8", t: "World average" }]} />
      <Plot
        className="h-[340px] sm:h-[460px] mb-8"
        label="Income per person in India, China and the world"
        svg={<>
          {[5000, 10000, 15000].map((v) => <Stroke key={v} d={`M0 ${y(v)}H88`} c="#12263f33" w={1} />)}
          <Stroke d={line(L(C))} c="#ea580c" w={4} /><Stroke d={line(L(W))} c="#2360d8" w={4} />
          <path d={area(L(I))} fill="#12263f" />
          {[1947, 1991].map((v) => <Stroke key={v} d={`M${x(v)} 8V100`} c="#12263f" w={1.5} dash="3 5" />)}
        </>}
      >
        {[5000, 10000, 15000].map((v) => <At key={v} x={0} y={y(v)} className="-translate-y-[20px] font-plex text-[13px]">${fmt(v)}</At>)}
        <At x={x(1947)} y={0} className="-translate-x-full pr-2 text-right"><Name>1947</Name><Small>Independence</Small></At>
        <At x={x(1991)} y={0} className="-translate-x-full pr-2 text-right"><Name>1991</Name><Small>Reforms</Small></At>
        {([[C, "#f8b48a"], [W, "#2360d8"], [I, "#12263f"]] as [P[], string][]).map(([s, c], i) => <At key={i} x={89} y={y(s[s.length - 1][1])} className="-translate-y-1/2 font-playfair text-[19px] sm:text-[30px] leading-none" style={{ color: ({ "#f8b48a": "#c2410c", "#9dbbf2": "#2360d8" } as Record<string, string>)[c] ?? c }}>${fmt(s[s.length - 1][1])}</At>)}
        {[1850, 1900, 1950, 2000].map((v, i) => <At key={v} x={x(v)} y={100} className={`${i ? "-translate-x-1/2" : ""} pt-2 font-plex text-[13px]`}>{v}</At>)}
        <Bands colour="#12263f" items={hover.map(([a, v]) => ({ x: x(a), tip: `$${fmt(v)}|India, ${a}${a >= 1950 ? `|China $${fmt(near(C, a)[1])}` : ""}` }))} />
      </Plot>
    </StoryPanel>
  );
}

export function RupeeRise() {
  const fixed: P[] = [[1947, 3.31], [1949, 3.31], [1949, 4.76], [1966, 4.76], [1966, 7.5], [1971, 7.5]];
  const F = fx as P[];
  const x = scale(1947, 2025, 0, 97), y = scale(0, 92, 100, 4);
  const a = fixed.map(([p, q]) => [x(p), y(q)] as [number, number]), b = F.map(([p, q]) => [x(p), y(q)] as [number, number]);
  return (
    <StoryPanel theme={T.brick} title="It took Rs 3.31 to buy a dollar in 1947. It took Rs 87.15 in 2025" deck="Rupees needed for one US dollar. The mountain grows as the rupee weakens." source="Official parities from historical records. Annual averages for 1973 to 2025 from the US Federal Reserve H.10 series." note="The rupee was pegged to sterling until the early 1970s, so the first part moves in steps. From 1975 it was linked to a basket of currencies. From 1993 the market set the rate. Figures for 1972 are not shown.">
      <Keys className="mb-5" items={[{ c: "#ea580c", t: "Official fixed rate" }, { c: "#12263f", t: "Yearly average rate" }]} />
      <Plot
        className="h-[340px] sm:h-[460px] mb-8"
        label="Rupees per US dollar, 1947 to 2025"
        svg={<>{[25, 50, 75].map((v) => <Stroke key={v} d={`M0 ${y(v)}H97`} c="#12263f33" w={1} />)}<path d={area(b)} fill="#f8b48a" /><path d={area(a)} fill="#ea580c" /><Stroke d={line(b)} c="#12263f" w={4} /></>}
      >
        {[25, 50, 75].map((v) => <At key={v} x={0} y={y(v)} className="-translate-y-[20px] font-plex text-[13px]">Rs {v}</At>)}
        {([[1966, 7.5, "1966 devaluation"], [1991, F.find((p) => p[0] === 1991)![1], "1991 crisis"], [2008, F.find((p) => p[0] === 2008)![1], "2008 slide begins"]] as [number, number, string][]).map(([p, q, t]) => <At key={p} x={x(p)} y={y(q)} className="w-3.5 h-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ea580c] ring-[3px] ring-[#a63c05]"><span className={`absolute font-plex text-[13px] sm:text-[15px] whitespace-nowrap ${p === 2008 ? "-right-[52px] sm:right-auto sm:left-0 top-[22px] font-semibold text-navy" : p === 1966 ? "-right-[50px] sm:right-0 bottom-[22px]" : "right-0 bottom-[22px]"}`}>{t}</span></At>)}
        {[1947, 1970, 1990, 2010, 2025].map((v, i) => <At key={v} x={x(v)} y={100} className={`${i ? "-translate-x-1/2" : ""} pt-2 font-plex text-[13px]`}>{v}</At>)}
        <Bands colour="#12263f" items={[...([[1947, 3.31], [1950, 4.76], [1955, 4.76], [1960, 4.76], [1965, 4.76], [1968, 7.5], [1971, 7.5]] as P[]), ...F].map(([p, q]) => ({ x: x(p), tip: `Rs ${fmt(q, 2)}|For one dollar, ${p}` }))} />
      </Plot>
    </StoryPanel>
  );
}
export function CoinStacks() {
  const S: P[] = [[1947, 3.31], [1950, 4.76], [1967, 7.5], [1990, 17.49], [2007, 41.18], [2025, 87.15]];
  const H = 5.2;
  return (
    <StoryPanel theme={T.sand} title="The stack of rupees that buys one dollar" deck="Each coin is one rupee. The top coin is cut to the exact paise." source="Official parities to 1971. Annual averages from the US Federal Reserve H.10 series.">
      <svg viewBox="0 0 660 500" className="w-full h-auto" role="img" aria-label={S.map(([y, v]) => `${y}: Rs ${v}`).join(", ")}>
        {S.map(([yr, v], c) => {
          const cx = 55 + c * 110, n = Math.ceil(v);
          return (
            <g key={yr} data-tip={`Rs ${fmt(v, 2)}|For one dollar in ${yr}`}>
              {Array.from({ length: n }, (_, k) => { const h = Math.min(1, v - k) * H; return <rect key={k} x={cx - 38 + ((k * 7) % 5) - 2} y={r2(462 - k * H - h)} width={76} height={r2(Math.max(0.6, h - 0.9))} rx={2} fill={k % 2 ? "#ea580c" : "#f8b48a"} />; })}
              <text x={cx} y={r2(452 - v * H)} textAnchor="middle" className="text-[38px] sm:text-[27px]" fill="#12263f" style={{ fontFamily: "var(--font-playfair)" }}>{fmt(v, 2)}</text>
              <text x={cx} y={492} textAnchor="middle" className="text-[28px] sm:text-[19px]" fontWeight={600} fill="#12263f">{yr}</text>
            </g>
          );
        })}
      </svg>
    </StoryPanel>
  );
}

const UPI: [string, number, string][] = [["FY17", 2, ""], ["FY18", 92, ""], ["FY23", 8375, ""], ["FY24", 13116, ""], ["FY25", 18586, "derived"], ["FY26", 24162, ""]];
export function UpiBloom() {
  const C = ["#12263f", "#153f96", "#2360d8", "#9dbbf2", "#8fd0b7", "#ea580c"];
  return (
    <StoryPanel theme={T.coral} title="From 2 crore payments to 24,162 crore in nine years" deck="UPI payments in each financial year, in crore. The area of each circle follows the number. The first year is the small orange dot at the bottom." source="Press Information Bureau releases from the Ministry of Finance and the Department of Financial Services." note="FY2025 is worked out from the 30% growth PIB reports for FY2026. Years without an official figure are not shown.">
      <div className="grid sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] gap-10 items-center">
        <svg viewBox="0 0 400 404" className="w-full h-auto" role="img" aria-label={UPI.map((u) => `${u[0]} ${u[1]} crore`).join(", ")}>
          {[...UPI].reverse().map(([y, v, n]) => { const r = Math.max(2.4, Math.sqrt(v / 24162) * 198), i = UPI.findIndex((u) => u[0] === y); return <circle key={y} cx="200" cy={402 - r} r={r} fill={C[5 - i]} data-tip={`${fmt(v)} crore|UPI payments, ${y}${n ? "|Worked out from growth" : ""}`} />; })}
        </svg>
        <ul className="space-y-3">{[...UPI].reverse().map(([y, v], i) => <li key={y} className="flex items-center gap-4"><span className="w-7 h-7 rounded-full shrink-0" style={{ background: C[i] }} /><span className="font-playfair text-[34px] leading-none">{fmt(v)}</span><Name>{y}</Name></li>)}</ul>
      </div>
    </StoryPanel>
  );
}
