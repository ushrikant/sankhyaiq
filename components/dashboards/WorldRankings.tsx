import data from "@/data/world-rankings.json";
import Panel from "@/components/stage/Panel";
import { T } from "@/components/stage/themes";
import { Grid, Keys, Mid, Name, Numbers, Small, fmt, ordinal } from "@/components/stage/kit";

type M = (typeof data)[number];
const find = (n: string) => data.find((m) => m.m === n) as M;
const PER_PERSON = new Set(["GDP per person", "CO2 per person", "Electricity per person"]);
const SHORT: Record<string, string> = { "GDP (PPP)": "Size of economy", "Electricity generated": "Electricity made", "GDP per person": "Income per person", "Electricity per person": "Power per person" };
const nm = (m: M) => SHORT[m.m] ?? m.m;
const HOT = ["#ea580c", "#f8b48a", "#2360d8", "#9dbbf2", "#0b8f63", "#a63c05", "#ea580c", "#f8b48a", "#2360d8"];
const val = (m: M) => `${fmt(m.value, m.value < 100 ? 1 : 0)} ${m.unit.replace("Million", "million").replace("Trillion", "trillion").replace("Tonnes", "tonnes").replace("Int. $", "intl. $").replace("int. $", "intl. $")}`;
const SRC = "Our World in Data, CO2 and energy datasets.";

// Height is the share of countries India ranks above.
const high = (rank: number, of: number) => (of - rank) / (of - 1);

function KiteShape({ c, ghost }: { c: string; ghost?: boolean }) {
  return (
    <svg viewBox="0 0 48 66" className="w-10 sm:w-12 h-auto block overflow-visible" aria-hidden>
      <path d="M24 1 46 24 24 47 2 24Z" fill={ghost ? "#ffffff66" : c} stroke={ghost ? "#12263f" : "none"} strokeDasharray="4 3" strokeWidth={ghost ? 1.4 : 0} />
      {!ghost && <path d="M24 1 46 24 24 24Z" fill="#ffffff" fillOpacity={0.32} />}
      {!ghost && <path d="M24 1V47M2 24Q24 14 46 24" fill="none" stroke="#ffffff" strokeOpacity={0.8} strokeWidth={1.4} />}
      {!ghost && <path d="m17 60 7-13 7 13Z" fill={c} />}
    </svg>
  );
}

function Kite({ m, i }: { m: M; i: number }) {
  const pp = PER_PERSON.has(m.m);
  const c = pp ? "#12263f" : HOT[i % HOT.length];
  const y = 74 - high(m.rank, m.of) * 72;
  const y0 = 74 - high(m.rank0, m.of) * 72;
  return (
    <div data-tip={`${ordinal(m.rank)} of ${m.of}|${m.m}, ${m.year}|${val(m)}|${ordinal(m.rank0)} in ${m.year0}`}>
      <div className="relative h-[210px] sm:h-[250px] lg:h-[430px]">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full" aria-hidden>
          <path d={`M50 100Q ${i % 2 ? 72 : 30} ${(100 + y) / 2 + 8} 50 ${y + 8}`} fill="none" stroke="#12263f" strokeOpacity={0.5} strokeWidth={1.2} vectorEffect="non-scaling-stroke" />
        </svg>
        {Math.abs(y0 - y) > 2.4 && (
          <div className="absolute left-1/2 -translate-x-1/2" style={{ top: `${y0}%` }}><KiteShape c={c} ghost /></div>
        )}
        <div className="absolute left-1/2 -translate-x-1/2" style={{ top: `${y}%` }}><KiteShape c={c} /></div>
      </div>
      <div className="text-center pt-2 border-t-2 border-[#12263f]">
        <p className="font-playfair text-[30px] leading-[30px]">{ordinal(m.rank)}</p>
        <Small className="mt-1 px-0.5">{nm(m)}</Small>
      </div>
    </div>
  );
}

export default function WorldRankings() {
  const order = [...data].sort((a, b) => high(b.rank, b.of) - high(a.rank, a.of));
  const moved = [...data].filter((m) => m.rank !== m.rank0).sort((a, b) => b.rank0 - b.rank - (a.rank0 - a.rank));
  const top = data.filter((m) => m.top.includes("India"));
  const maxMove = Math.max(...moved.map((m) => Math.abs(m.rank0 - m.rank)));
  const inc = find("GDP per person");
  return (
    <Grid>
      <Panel
        className="lg:col-span-12"
        headClass="max-w-[30ch]"
        theme={T.sky}
        title="India flies high in total and low per person"
        deck="Each kite is one measure. The higher the kite, the more countries India ranks above. Dashed kites show the place ten years earlier."
        source={SRC}
        note="Ranks count every country or territory with a reported figure for that year."
      >
        <Keys className="mb-6" items={[{ c: "#ea580c", t: "Bright kites: totals for the country" }, { c: "#12263f", t: "Dark kites: per person" }]} />
        <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-12 gap-x-2 gap-y-8">
          {order.map((m, i) => <Kite key={m.m} m={m} i={i} />)}
        </div>
      </Panel>

      <Panel
        className="lg:col-span-5"
        theme={T.coral}
        title="Per person ranks climbed most"
        deck="Places gained or lost against ten years earlier. Measures that did not move are left out."
        source={SRC}
      >
        <ul className="space-y-4">
          {moved.map((m) => {
            const d = m.rank0 - m.rank;
            return (
              <li key={m.m} data-tip={`${d > 0 ? "Up" : "Down"} ${Math.abs(d)}|${m.m}|${ordinal(m.rank0)} in ${m.year0}|${ordinal(m.rank)} in ${m.year}`}>
                <div className="flex justify-between items-baseline gap-3">
                  <Name>{nm(m)}</Name>
                  <Small>{ordinal(m.rank0)} to {ordinal(m.rank)}</Small>
                </div>
                <div className="flex gap-1 mt-1.5" aria-hidden>
                  {Array.from({ length: maxMove }, (_, i) => (
                    <svg key={i} viewBox="0 0 20 16" className="flex-1 min-w-0 h-5">
                      {i < Math.abs(d) && <path d={d > 0 ? "M10 1 19 15H1Z" : "M10 15 1 1h18Z"} fill={d > 0 ? "#12263f" : "#ffffff"} />}
                    </svg>
                  ))}
                </div>
              </li>
            );
          })}
        </ul>
        <Keys className="mt-6" items={[{ c: "#12263f", t: "Up" }, { c: "#ffffff", t: "Down" }]} />
      </Panel>

      <Panel
        className="lg:col-span-7"
        theme={T.cobalt}
        title={`India stands on ${top.length} of 12 podiums`}
        deck="The three leading countries on each measure where India makes the top three."
        source={SRC}
      >
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-9 lg:gap-y-14">
          {top.map((m) => (
            <div key={m.m}>
              <div className="flex items-end gap-1 h-[112px] lg:h-[200px]">
                {[1, 0, 2].map((k) => {
                  const india = m.top[k] === "India";
                  return (
                    <div key={k} className="flex-1 min-w-0 h-full flex flex-col justify-end" data-tip={`${ordinal(k + 1)}|${m.top[k]}|${m.m}, ${m.year}`}>
                      <div className="rounded-t-[4px] flex justify-center pt-1.5" style={{ height: `${[100, 72, 50][k]}%`, background: india ? "#f8b48a" : "#2360d8", color: india ? "#12263f" : "#ffffff" }}>
                        <span className="font-playfair text-[28px] leading-[28px]">{k + 1}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
              <Name className="mt-2.5">{nm(m)}</Name>
              <Small c="#4c5a6e">{m.top.map((c) => (c === "United States" ? "US" : c)).join(", ")}</Small>
            </div>
          ))}
        </div>
      </Panel>

      <Panel
        className="lg:col-span-12"
        headClass=""
        theme={T.lime}
        title="Ten years of growth, side by side"
        deck="India's own figure then and now. The dark circle is the latest year. The white circle inside is ten years earlier. Circle area follows the number."
        source={SRC}
      >
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-5 gap-y-8">
          {data.map((m) => {
            const r = Math.sqrt(m.value0 / m.value) * 48;
            const x = m.value / m.value0;
            return (
              <div key={m.m} data-tip={`${x >= 10 ? fmt(x, 0) : fmt(x, 1)} times|${m.m}|${fmt(m.value0, m.value0 < 100 ? 1 : 0)} in ${m.year0}|${fmt(m.value, m.value < 100 ? 1 : 0)} in ${m.year}`}>
                <svg viewBox="0 0 100 100" className="w-full max-w-[150px] h-auto" role="img" aria-label={`${m.m}: ${fmt(x, 1)} times the level ten years earlier`}>
                  <circle cx="50" cy="50" r="48" fill="#12263f" />
                  <circle cx="50" cy={98 - r} r={r} fill="#ffffff" />
                </svg>
                <Mid className="mt-2 !text-[34px] !leading-[34px]">{x >= 10 ? fmt(x, 0) : fmt(x, 1)}×</Mid>
                <Name className="mt-1">{nm(m)}</Name>
                <Small c="#4c5a6e">{val(m)}</Small>
              </div>
            );
          })}
        </div>
      </Panel>

      <div className="lg:col-span-12 pt-4">
        <Numbers
          note={`Income per person was $${fmt(inc.value)} in ${inc.year}, in international dollars.`}
          columns={["Measure", "Year", "India", "Rank", "Of", "Rank then", "Leaders"]}
          rows={data.map((m) => [m.m, String(m.year), val(m), ordinal(m.rank), m.of, `${ordinal(m.rank0)} (${m.year0})`, m.top.join(", ")])}
        />
      </div>
    </Grid>
  );
}
