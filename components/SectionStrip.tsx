import Link from "next/link";
import { sections } from "@/lib/sections";

// Juice category index: one 48px serif row per section, full width, a hairline above each
// that draws from the left as the list scrolls into view.
export default function SectionStrip({ exclude }: { exclude?: string }) {
  const list = sections.filter((s) => s.slug !== exclude);
  return (
    <section aria-label="Sections" id="sections" className="w-full scroll-mt-6">
      {list.map((s, i) => (
        <Link key={s.slug} href={`/${s.slug}`} className="group block hover:bg-hover transition-colors" data-draw data-i={i}>
          <div className="hairline hairline-left" />
          <div className="wrap py-[9px] flex items-center justify-between gap-6">
            <span className="j-cat-text font-playfair text-[36px] leading-[44px] sm:text-[48px] sm:leading-[56px] tracking-[-1px] text-navy">
              {s.label}
            </span>
            <span className="hidden md:block font-plex text-sm text-muted opacity-0 -translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0">
              {s.descriptor}
            </span>
          </div>
        </Link>
      ))}
      <div className="hairline hairline-left" data-draw data-i={list.length} />
    </section>
  );
}
