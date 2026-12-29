import ex from "@/data/exoplanets-by-year.json";
import { T } from "@/components/stage/themes";
import { Mid, Name, fmt, r2 } from "@/components/stage/kit";
import StoryPanel from "./StoryPanel";
import { Sunflower } from "./animals";

const NASA = "NASA Exoplanet Archive, queried 3 October 2026.";
export function PlanetRise() {
  const E = (ex as number[][]).filter((r) => r[0] >= 1995);
  const C = ["#2360d8", "#ea580c", "#f8b48a", "#0b8f63", "#a63c05", "#9dbbf2"];
  const X = (i: number) => 22 + i * 30.4, base = 470;
  return (
    <StoryPanel theme={T.space} title="Two huge years gave us more than a third of all known planets" deck="Planets beyond the Sun confirmed in each year of discovery. The beam rises with the count and the planet on top grows with it." source={`${NASA} Planetary Systems Composite table.`} note="All methods. 2026 is a partial year, to 3 October.">
      <p className="sm:hidden font-plex text-[15px] mb-3">Swipe back for the earlier years.</p>
      <div dir="rtl" className="overflow-x-auto clip-ok -mx-5 px-5 sm:mx-0 sm:px-0">
        <svg style={{ direction: "ltr" }} viewBox="0 0 990 510" className="w-full min-w-[680px] h-auto" role="img" aria-label="Exoplanets confirmed each year from 1995 to 2026">
          {Array.from({ length: 60 }, (_, i) => <circle key={i} cx={(i * 173) % 990} cy={(i * 97) % 330} r={0.7 + (i % 3) * 0.4} fill="#12263f" opacity={0.35} />)}
          {E.map(([y, n, t], i) => {
            const h = (n / 1504) * 350, r = 3 + Math.sqrt(n) * 0.86, top = base - h, c = C[i % 6];
            return (
              <g key={y} data-tip={`${fmt(n)}|Planets confirmed in ${y}|${fmt(t)} by the transit method`}>
                <rect x={X(i) - 14} y="60" width="28" height="430" fill="transparent" />
                <path d={`M${X(i) - 1.500} ${r2(top)}L${X(i) - 7} ${base}H${X(i) + 7}L${X(i) + 1.500} ${r2(top)}Z`} fill={c} opacity={0.55} />
                <circle cx={X(i)} cy={r2(top - r * 0.5)} r={r2(r)} fill={c} />
                {n > 140 && <ellipse cx={X(i)} cy={r2(top - r * 0.5)} rx={r2(r * 1.5)} ry={r2(r * 0.32)} fill="none" stroke="#12263f" strokeWidth={1.500} transform={`rotate(-18 ${X(i)} ${r2(top - r * 0.5)})`} />}
                {[2014, 2016, 2021].includes(y) && <text x={X(i)} y={r2(top - r * 1.5 - 10)} textAnchor="middle" fontSize="30" fill="#12263f" style={{ fontFamily: "var(--font-playfair)" }}>{fmt(n)}</text>}
                {y % 5 === 0 && <text x={X(i)} y="498" textAnchor="middle" fontSize="16" fill="#4c5a6e">{y}</text>}
              </g>
            );
          })}
          <rect x="0" y={base} width="990" height="2" fill="#12263f" opacity="0.6" />
        </svg>
      </div>
    </StoryPanel>
  );
}
const M: [string, number, string][] = [["Transit", 4711, "#2360d8"], ["Radial velocity", 1203, "#ea580c"], ["Microlensing", 292, "#9dbbf2"], ["Direct imaging", 97, "#0b8f63"], ["Timing methods", 56, "#f8b48a"], ["Other", 16, "#12263f"]];
export function PlanetMethods() {
  return (
    <StoryPanel theme={T.lilac} title="Three in four planets were found by a dip in starlight" deck="Every dot is about ten planets, grouped by how they were found." source={NASA} note="All years to 3 October 2026. Groups with fewer than ten planets left over are rounded.">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-8">
        {M.map(([n, v, c]) => (
          <div key={n} className="text-center" data-tip={`${fmt(v)}|${n}|${fmt((v / 6375) * 100, 1)}% of all known planets`}>
            <Sunflower n={Math.round(v / 10)} c={c} size={Math.sqrt(v / 10) * 12.5 + 10} label={`${n}: ${v}`} />
            <Mid className="mt-3">{fmt(v)}</Mid><Name>{n}</Name>
          </div>
        ))}
      </div>
    </StoryPanel>
  );
}
