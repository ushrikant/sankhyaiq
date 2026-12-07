import Link from "next/link";
import JImage from "@/components/JImage";
import { formatDate, type Dashboard } from "@/lib/dashboards";
import { getSectionBySlug } from "@/lib/sections";
import { dashboardImage } from "@/lib/images";

// Juice dashboard card: tall 296px illustration, serif title, uppercase meta.
export default function DashboardCard({ d, col = 0, showExcerpt = false }: { d: Dashboard; col?: number; showExcerpt?: boolean }) {
  const accent = getSectionBySlug(d.section)?.accentColor ?? "#4f7a3a";
  const img = dashboardImage(d.slug);
  return (
    <Link href={`/dashboards/${d.slug}`} className="j-card flex flex-col h-full" data-reveal data-col={col}>
      <JImage
        src={img?.src}
        alt={img?.alt ?? d.title}
        height={296}
        ground="#e1ddcf"
        sizes="(min-width: 1280px) 300px, (min-width: 640px) 45vw, 100vw"
        fallback={
          <div className="absolute inset-0 flex items-end p-5">
            <p className="font-playfair text-[28px] leading-[1.05]" style={{ color: accent }}>{d.kicker}</p>
          </div>
        }
      />
      <h3 className="j-headline mt-[18px]">{d.title}</h3>
      {showExcerpt && <p className="j-excerpt mt-[14px] line-clamp-3">{d.excerpt}</p>}
      <p className="j-meta mt-[14px]">By SankhyaIQ &bull; Dashboard &bull; Checked {formatDate(d.updated)}</p>
    </Link>
  );
}
