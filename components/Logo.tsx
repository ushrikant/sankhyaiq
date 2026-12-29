// Four bars in the four colours of the site.
export function Bars({ first = "#12263f", className = "w-[26px] h-[22px]" }: { first?: string; className?: string }) {
  return (
    <svg viewBox="0 0 26 22" className={className} aria-hidden>
      {[[first, 9], ["#2360d8", 15], ["#0b8f63", 12], ["#ea580c", 22]].map(([c, h], i) => <rect key={i} x={i * 7} y={22 - +h} width={5} height={h} fill={String(c)} />)}
    </svg>
  );
}
