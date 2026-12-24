interface Stat {
  value: string;
  label: string;
}

const TILE = [["#15135c", "#ffffff"], ["#ffb51f", "#1a1550"], ["#7fe0d3", "#0d2f45"], ["#ffd3df", "#3a0f3f"], ["#d3ee5e", "#15361d"], ["#ff8b73", "#3b0a18"]];

// Headline numbers on colour tiles. Use where a single figure tells the story better than a chart.
export default function StatGrid({ stats }: { stats: Stat[] }) {
  const cols = stats.length % 3 === 0 ? "sm:grid-cols-3" : stats.length === 4 ? "sm:grid-cols-4" : "sm:grid-cols-2";
  return (
    <div className={`not-prose my-10 grid grid-cols-2 ${cols} gap-3 relative left-1/2 -translate-x-1/2 w-[calc(100vw-40px)] max-w-[1040px]`}>
      {stats.map((s, i) => (
        <div key={s.label} className={`rounded-[6px] p-4 sm:p-6 flex flex-col justify-between gap-7 ${stats.length === 3 && i === 0 ? "col-span-2 sm:col-span-1" : ""}`} style={{ background: TILE[i % 6][0], color: TILE[i % 6][1] }}>
          <p className="font-playfair text-[36px] leading-[36px] sm:text-[52px] sm:leading-[50px] tracking-[-0.8px]">{s.value}</p>
          <p className="font-plex text-[15px] leading-[21px]">{s.label}</p>
        </div>
      ))}
    </div>
  );
}
