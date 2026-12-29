interface Stat {
  value: string;
  label: string;
}

// Headline numbers in the pale frame. Use where a single figure tells the story better than a chart.
export default function StatGrid({ stats }: { stats: Stat[] }) {
  const cols = stats.length % 3 === 0 ? "sm:grid-cols-3" : stats.length === 4 ? "sm:grid-cols-4" : "sm:grid-cols-2";
  return (
    <div className={`not-prose my-10 grid grid-cols-2 ${cols} gap-3 relative left-1/2 -translate-x-1/2 w-[calc(100vw-40px)] max-w-[1040px]`}>
      {stats.map((s, i) => (
        <div key={s.label} className={`border-t-[3px] border-cobalt bg-surface text-navy p-4 sm:p-6 flex flex-col justify-between gap-5 ${stats.length === 3 && i === 0 ? "col-span-2 sm:col-span-1" : ""}`}>
          <p className="font-playfair text-[30px] leading-[33px] sm:text-[40px] sm:leading-[43px]">{s.value}</p>
          <p className="font-plex text-base leading-6">{s.label}</p>
        </div>
      ))}
    </div>
  );
}
