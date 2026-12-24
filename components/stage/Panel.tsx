import type { ReactNode } from "react";
import TipLayer from "./TipLayer";

// One bold colour field per chart. Every panel carries its source and the SankhyaIQ mark,
// so a screenshot of any one of them can travel alone.
export interface PanelTheme {
  ground: string;
  ink: string;
  // Second ink for decks and notes. Must stay readable on the ground.
  soft: string;
  // Four bar colours for the brand mark.
  mark: [string, string, string, string];
}

export function BrandMark({ theme }: { theme: PanelTheme }) {
  const heights = [7, 12, 9, 16];
  return (
    <span className="inline-flex items-end gap-2 shrink-0" style={{ color: theme.ink }}>
      <svg width="22" height="18" viewBox="0 0 22 18" aria-hidden>
        {heights.map((h, i) => (
          <rect key={i} x={i * 5.6} y={18 - h} width="4" height={h} rx="1" fill={theme.mark[i]} />
        ))}
      </svg>
      <span className="font-playfair text-[23px] leading-[18px]">SankhyaIQ</span>
    </span>
  );
}

export default function Panel({
  theme,
  title,
  deck,
  source,
  note,
  className = "",
  headClass = "max-w-[22ch]",
  deckClass = "max-w-[62ch]",
  children,
}: {
  theme: PanelTheme;
  title: string;
  deck: string;
  source: ReactNode;
  note?: ReactNode;
  className?: string;
  headClass?: string;
  deckClass?: string;
  children: ReactNode;
}) {
  return (
    <section
      className={`relative overflow-hidden rounded-[6px] flex flex-col p-5 sm:p-8 lg:p-10 ${className}`}
      style={{ background: theme.ground, color: theme.ink }}
    >
      <h2 className={`relative font-playfair text-[34px] leading-[36px] sm:text-[46px] sm:leading-[48px] tracking-[-0.7px] text-balance ${headClass}`}>
        {title}
      </h2>
      <p className={`relative font-plex text-[15px] leading-[23px] sm:text-base sm:leading-6 mt-3 ${deckClass}`} style={{ color: theme.soft }}>
        {deck}
      </p>
      <TipLayer className="flex-1 mt-7">{children}</TipLayer>
      <div className="relative mt-8 pt-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t" style={{ borderColor: `${theme.ink}40` }}>
        <p className="font-plex text-[13px] leading-[19px] max-w-[78ch]" style={{ color: theme.soft }}>
          {note && <>{note} </>}
          Source: {source}
        </p>
        <BrandMark theme={theme} />
      </div>
    </section>
  );
}
