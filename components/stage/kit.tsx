import type { CSSProperties, ReactNode } from "react";
import { fmt } from "@/components/charts/theme";

export { fmt };
export const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const MONTH = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export const mShort = (m: string) => `${MON[+m.slice(5, 7) - 1]} ${m.slice(2, 4)}`;
export const mLong = (m: string) => `${MONTH[+m.slice(5, 7) - 1]} ${m.slice(0, 4)}`;
export const signed = (n: number, d = 0) => `${n > 0 ? "+" : n < 0 ? "−" : ""}${fmt(Math.abs(n), d)}`;
export const ordinal = (n: number) => {
  const v = n % 100;
  return `${n}${v >= 11 && v <= 13 ? "th" : (["th", "st", "nd", "rd"][n % 10] ?? "th")}`;
};
// Repeatable scatter, so server and browser draw the same picture.
export const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
export const r2 = (n: number) => Math.round(n * 100) / 100;

export const DROP = "M10 0C10 0 2 9.6 2 15a8 8 0 0 0 16 0C18 9.6 10 0 10 0Z";
export const PERSON = "M10 0a4.4 4.4 0 1 1 0 8.8A4.4 4.4 0 0 1 10 0ZM5.6 10.2h8.8a3 3 0 0 1 3 3v8.2a1.6 1.6 0 0 1-3.2 0v-6.2h-.9V32a1.8 1.8 0 0 1-3.6 0 1.8 1.8 0 0 1-3.6 0V15.2h-.3v6.2a1.6 1.6 0 0 1-3.2 0v-8.2a3 3 0 0 1 3-3Z";

// A chart field that stretches while its text stays the same size: marks sit in a 0 to 100 space, words are HTML.
export function Plot({ className = "h-[320px] sm:h-[420px]", label, svg, children, style }: { className?: string; label: string; svg?: ReactNode; children?: ReactNode; style?: CSSProperties }) {
  return (
    <div className={`relative ${className}`} style={style} role="img" aria-label={label}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full overflow-visible" aria-hidden>
        {svg}
      </svg>
      {children}
    </div>
  );
}
export function At({ x, y, className = "", style, children, tip }: { x: number; y: number; className?: string; style?: CSSProperties; children?: ReactNode; tip?: string }) {
  return (
    <div className={`absolute ${className}`} style={{ left: `${r2(x)}%`, top: `${r2(y)}%`, ...style }} data-tip={tip}>
      {children}
    </div>
  );
}
export const scale = (d0: number, d1: number, r0: number, r1: number) => (v: number) => r2(r0 + ((v - d0) / (d1 - d0)) * (r1 - r0));
export const line = (p: [number, number][]) => p.map(([x, y], i) => `${i ? "L" : "M"}${r2(x)},${r2(y)}`).join("");
export const area = (p: [number, number][], base = 100) => `${line(p)}L${r2(p[p.length - 1][0])},${base}L${r2(p[0][0])},${base}Z`;
export const Stroke = ({ d, c, w = 3, dash }: { d: string; c: string; w?: number; dash?: string }) => (
  <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={dash} vectorEffect="non-scaling-stroke" />
);
// One full height hover band per x position, with a hairline that shows while it is active.
export function Bands({ items, colour }: { items: { x: number; tip: string }[]; colour: string }) {
  return (
    <>
      {items.map((it, i) => {
        const a = i ? (items[i - 1].x + it.x) / 2 : it.x - (items[1].x - it.x) / 2;
        const b = i < items.length - 1 ? (items[i + 1].x + it.x) / 2 : it.x + (it.x - items[i - 1].x) / 2;
        return (
          <div key={i} data-tip={it.tip} className="group absolute inset-y-0" style={{ left: `${r2(a)}%`, width: `${r2(b - a)}%` }}>
            <span className="absolute inset-y-0 w-px opacity-0 group-hover:opacity-100 pointer-events-none" style={{ left: `${r2(((it.x - a) / (b - a)) * 100)}%`, background: colour }} />
          </div>
        );
      })}
    </>
  );
}
// Pale steps are for shapes. Words in the same family use the full colour.
const WORD: Record<string, string> = { "#f8b48a": "#c2410c", "#9dbbf2": "#2360d8", "#8fd0b7": "#0b8f63", "#c9d3df": "#4c5a6e" };
const word = (c?: string) => (c ? WORD[c] ?? c : c);
export const Big = ({ children, c, className = "" }: { children: ReactNode; c?: string; className?: string }) => (
  <p className={`font-playfair text-[84px] leading-[76px] sm:text-[128px] sm:leading-[112px] tracking-[-3px] ${className}`} style={{ color: word(c) }}>{children}</p>
);
export const Mid = ({ children, c, className = "" }: { children: ReactNode; c?: string; className?: string }) => (
  <p className={`font-playfair text-[38px] leading-[38px] sm:text-[50px] sm:leading-[48px] tracking-[-0.8px] ${className}`} style={{ color: word(c) }}>{children}</p>
);
export const Name = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <p className={`font-plex text-[15px] leading-5 font-semibold ${className}`}>{children}</p>
);
export const Small = ({ children, className = "", c }: { children: ReactNode; className?: string; c?: string }) => (
  <p className={`font-plex text-[13px] leading-[18px] ${className}`} style={{ color: word(c) }}>{children}</p>
);
export function Keys({ items, className = "" }: { items: { c: string; t: ReactNode; ring?: boolean }[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-x-6 gap-y-2 font-plex text-[15px] leading-5 ${className}`}>
      {items.map((k, i) => (
        <li key={i} className="inline-flex items-center gap-2">
          <span className="w-3.5 h-3.5 rounded-full shrink-0" style={k.ring ? { border: `2px solid ${k.c}` } : { background: k.c }} aria-hidden />
          {k.t}
        </li>
      ))}
    </ul>
  );
}
// n marks drawn from one glyph on a grid. fill(i) gives each mark its colour.
export function Field({ n, cols, d, gw, gh, fill, label, className = "w-full h-auto", tip, pad = 1.15 }: { n: number; cols: number; d: string; gw: number; gh: number; fill: (i: number) => string; label: string; className?: string; tip?: (i: number) => string; pad?: number }) {
  const cw = gw * pad, ch = gh * pad;
  return (
    <svg viewBox={`0 0 ${r2(cols * cw)} ${r2(Math.ceil(n / cols) * ch)}`} className={className} role="img" aria-label={label}>
      {Array.from({ length: n }, (_, i) => (
        <path key={i} d={d} transform={`translate(${r2((i % cols) * cw + (cw - gw) / 2)} ${r2(Math.floor(i / cols) * ch)})`} fill={fill(i)} data-tip={tip?.(i)} />
      ))}
    </svg>
  );
}
// Numbers behind the charts, one tap away.
export function Numbers({ title = "See every number", columns, rows, note }: { title?: string; columns: string[]; rows: (string | number)[][]; note?: string }) {
  return (
    <details className="border-t border-hair group">
      <summary className="cursor-pointer list-none flex justify-between items-center gap-4 py-4 h-card">
        {title}
        <span className="font-plex text-[15px] rounded-[4px] border border-pill px-4 py-2 group-open:hidden">Open</span>
        <span className="font-plex text-[15px] rounded-[4px] border border-pill px-4 py-2 hidden group-open:inline">Close</span>
      </summary>
      {note && <p className="font-plex text-[15px] leading-6 text-muted pb-3 max-w-[78ch]">{note}</p>}
      <div className="overflow-auto max-h-[32rem] pb-4">
        <table className="w-full font-plex text-[15px] leading-5 text-left border-collapse">
          <thead className="sticky top-0 bg-white">
            <tr>{columns.map((c, i) => <th key={c} className={`py-2.5 pr-5 font-semibold whitespace-nowrap ${i ? "text-right" : ""}`}>{c}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((r, k) => (
              <tr key={k} className="border-t border-hair">
                {r.map((c, i) => <td key={i} className={`py-2 pr-5 ${i ? "text-right tabular-nums" : ""}`}>{typeof c === "number" ? c.toLocaleString("en-IN") : c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}
export const Grid = ({ children }: { children: ReactNode }) => <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">{children}</div>;
