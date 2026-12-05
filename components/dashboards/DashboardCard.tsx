import Link from "next/link";
import { formatDate, type Dashboard } from "@/lib/dashboards";
import { getSectionBySlug } from "@/lib/sections";

// Tall paper thumb with the dashboard's headline number, then title and meta, as in the Juice layout.
export default function DashboardCard({ d }: { d: Dashboard }) {
  const section = getSectionBySlug(d.section);
  const accent = section?.accentColor ?? "#1565c0";
  return (
    <Link href={`/dashboards/${d.slug}`} className="card group flex flex-col h-full">
      <div className="thumb h-[230px]">
        <div className="thumb-inner absolute inset-0 flex flex-col justify-between p-5" style={{ background: "#f6f3e8" }}>
          <div className="flex items-center justify-between">
            <span className="eyebrow">{d.cadence}</span>
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: accent }} aria-hidden />
          </div>
          <div className="space-y-3" aria-hidden>
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-px" style={{ background: accent, opacity: 0.18 }} />
            ))}
          </div>
          <p className="font-playfair text-[28px] leading-[1.05]" style={{ color: accent }}>{d.kicker}</p>
        </div>
      </div>
      <h3 className="card-title mt-4">{d.title}</h3>
      <p className="font-plex text-[15px] leading-6 text-muted mt-3 line-clamp-3">{d.excerpt}</p>
      <p className="eyebrow mt-3">Dashboard &bull; Checked {formatDate(d.updated)}</p>
    </Link>
  );
}
