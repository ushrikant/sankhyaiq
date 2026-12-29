"use client";

import { useState, type KeyboardEvent } from "react";
import { MAP_H, MAP_W, STEPS, countOf, inWords, signed, stepOf, subs, type Category } from "./monsoon";

export interface Season {
  mm: string;
  lpa: string;
  gap: string;
  pct: number;
  regions: Record<string, number>;
}

const CATS: Category[] = ["Deficient", "Normal", "Excess"];
const LO = subs[0].v;
const HI = subs[subs.length - 1].v;
const SPAN = HI - LO;
const ordinal = (n: number) => {
  const t = n % 100;
  if (t >= 11 && t <= 13) return `${n}th`;
  return `${n}${["th", "st", "nd", "rd"][n % 10] ?? "th"}`;
};
const place = (rank: number) =>
  rank <= 18 ? (rank === 1 ? "Driest of 36" : `${ordinal(rank)} driest of 36`) : rank === 36 ? "Wettest of 36" : `${ordinal(37 - rank)} wettest of 36`;

// Thin coastal strips and islands carry their number beside them, on the dark ground.
const OUTSIDE: Record<string, [number, number]> = {
  "Lakshadweep": [-34, 0],
  "Andaman and Nicobar Islands": [-24, 0],
  "Konkan and Goa": [-23, 0],
  "Coastal Karnataka": [-26, 0],
  "Kerala and Mahe": [-28, 6],
  "Coastal Andhra Pradesh and Yanam": [44, 4],
  "Sub Himalayan West Bengal and Sikkim": [0, -24],
  "Nagaland, Manipur, Mizoram and Tripura": [30, 0],
};

// The map, the readout and the rank strip share one selection. Hover previews, click or arrow keys keep it.
export default function MonsoonMap({ season }: { season: Season }) {
  const [hover, setHover] = useState<number | null>(null);
  const [pin, setPin] = useState<number | null>(null);
  const [cat, setCat] = useState<Category | null>(null);
  const at = hover ?? pin;
  const s = at === null ? null : subs[at];
  const dim = (i: number) => (cat !== null && subs[i].category !== cat ? 0.16 : 1);
  const toggle = (i: number) => setPin((p) => (p === i ? null : i));

  function onKey(e: KeyboardEvent) {
    const from = pin ?? -1;
    const next =
      e.key === "ArrowRight" || e.key === "ArrowUp" ? Math.min(35, from + 1)
      : e.key === "ArrowLeft" || e.key === "ArrowDown" ? Math.max(0, from - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? 35
      : null;
    if (e.key === "Escape") setPin(null);
    if (next === null) return;
    e.preventDefault();
    setPin(next);
  }

  return (
    <>
      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] gap-x-10 gap-y-6">
        <div className="flex flex-col justify-between gap-8 order-2 lg:order-1">
          <div className="min-h-[230px] sm:min-h-[270px]" aria-live="polite">
            <p className="font-playfair text-[104px] leading-[92px] sm:text-[150px] sm:leading-[132px] tracking-[-4px]" style={{ color: s ? stepOf(s.v).fill : "#ea580c" }}>
              {s ? `${signed(s.v)}%` : `${season.pct}%`}
            </p>
            <p className="font-playfair text-[30px] leading-[33px] mt-3 text-white">{s ? s.name : "of normal rain, June to September"}</p>
            <p className="font-plex text-base leading-6 mt-2 max-w-[40ch] text-[#4c5a6e]">
              {s
                ? `${place(s.rank)}. IMD class: ${s.category.toLowerCase()}. Its region, ${s.region}, got ${season.regions[s.region]}% of average.`
                : `${season.mm} mm fell across India against an average of ${season.lpa} mm. The country ended ${season.gap} mm short.`}
            </p>
          </div>
          <div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by IMD class">
              {CATS.map((c) => (
                <button
                  key={c}
                  aria-pressed={cat === c}
                  onClick={() => setCat(cat === c ? null : c)}
                  className="font-plex text-[15px] leading-5 px-3 sm:px-4 py-3 rounded-[10px] border transition-colors focus-visible:!outline-white"
                  style={cat === c ? { background: "#ffffff", color: "#12263f", borderColor: "#ffffff" } : { color: "#ffffff", borderColor: "#2360d8" }}
                >
                  {c} <span className="font-semibold tabular-nums">{countOf(c)}</span>
                </button>
              ))}
            </div>
            <div className="mt-5 max-w-[420px]">
              <div className="flex gap-[2px]">
                {STEPS.map((t) => (
                  <span key={t.label} title={t.label} className="h-3 flex-1 first:rounded-l-[3px] last:rounded-r-[3px]" style={{ background: t.fill }} />
                ))}
              </div>
              <div className="flex justify-between font-plex text-[13px] leading-5 mt-1.5 text-[#4c5a6e]">
                <span>40% below or worse</span>
                <span>Normal</span>
                <span>20% above</span>
              </div>
            </div>
          </div>
        </div>

        <svg
          viewBox={`-6 -4 ${MAP_W + 14} ${MAP_H + 8}`}
          className="w-full h-auto order-1 lg:order-2 lg:-mt-[210px]"
          role="img"
          aria-label="Map of India showing how far 2026 monsoon rain was from normal in each of 36 IMD subdivisions"
          onPointerLeave={() => setHover(null)}
        >
          {subs.map((u, i) => (
            <g key={u.id} fill={stepOf(u.v).fill} stroke="#12263f" strokeWidth={1.4} style={{ opacity: dim(i), transition: "opacity 200ms" }} className="cursor-pointer" onPointerEnter={() => setHover(i)} onClick={() => toggle(i)}>
              {/* No fill here: the region panel reuses this shape in its own colours */}
              <path id={u.id} d={u.d} strokeLinejoin="round" />
              {u.name === "Lakshadweep" && <circle cx={u.c[0]} cy={u.c[1]} r={17} fill="#12263f" fillOpacity={0.01} stroke={stepOf(u.v).fill} strokeWidth={1.2} />}
              {u.name.startsWith("Andaman") && <rect x={u.c[0] - 14} y={u.c[1] - 28} width={62} height={156} fill="transparent" stroke="none" />}
            </g>
          ))}
          {at !== null && <path d={subs[at].d} fill="none" stroke="#ffffff" strokeWidth={3} strokeLinejoin="round" pointerEvents="none" />}
          {subs.map((u, i) => {
            const out = OUTSIDE[u.name];
            return (
              <text
                key={u.id}
                className="hidden sm:block"
                x={u.c[0] + (out?.[0] ?? 0)}
                y={u.c[1] + 4 + (out?.[1] ?? 0)}
                textAnchor="middle"
                fontSize={12}
                fontWeight={600}
                pointerEvents="none"
                fill={out ? "#ffffff" : stepOf(u.v).text}
                style={{ opacity: dim(i), transition: "opacity 200ms" }}
              >
                {signed(u.v)}
              </text>
            );
          })}
        </svg>
      </div>

      <div className="mt-9">
        <div className="flex justify-between gap-6 font-plex text-[15px] leading-[21px] text-[#4c5a6e]">
          <p>Driest: <span className="text-white">{subs[0].name}, {signed(LO)}%</span></p>
          <p className="text-right">Wettest: <span className="text-white">{subs[35].name}, {signed(HI)}%</span></p>
        </div>
        <div
          role="slider"
          tabIndex={0}
          aria-label="36 subdivisions from driest to wettest"
          aria-valuemin={1}
          aria-valuemax={36}
          aria-valuenow={(pin ?? 0) + 1}
          aria-valuetext={pin === null ? "None selected" : `${subs[pin].name}, ${inWords(subs[pin].v)}`}
          onKeyDown={onKey}
          onPointerLeave={() => setHover(null)}
          className="flex h-[130px] sm:h-[180px] mt-3 focus-visible:!outline-white rounded-[3px]"
        >
          {subs.map((u, i) => {
            const top = (Math.max(0, u.v) / SPAN) * -100;
            const h = (Math.max(1, Math.abs(u.v)) / SPAN) * 100;
            const zero = (HI / SPAN) * 100;
            return (
              <div key={u.id} className="relative flex-1 cursor-pointer" onPointerEnter={() => setHover(i)} onClick={() => toggle(i)} style={{ background: at === i ? "#ffffff30" : undefined }}>
                <span
                  className="absolute left-[12%] right-[12%]"
                  style={{
                    top: `${zero + top}%`,
                    height: `${h}%`,
                    background: stepOf(u.v).fill,
                    opacity: dim(i),
                    borderRadius: u.v < 0 ? "0 0 99px 99px" : "99px 99px 0 0",
                    transition: "opacity 200ms",
                  }}
                />
                <span className="absolute inset-x-0 h-px bg-white" style={{ top: `${zero}%` }} />
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
