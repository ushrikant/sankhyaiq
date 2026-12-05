import type React from "react";
import Link from "next/link";
import { sections } from "@/lib/sections";

// Category index from the Juice layout: one large serif row per section between left drawn hairlines.
export default function SectionStrip({ exclude }: { exclude?: string }) {
  const list = sections.filter((s) => s.slug !== exclude);
  return (
    <section aria-label="Browse by section" className="mt-24">
      <div className="wrap mb-6 flex items-baseline justify-between">
        <h2 className="!font-plex text-base !tracking-normal text-navy">Browse by section</h2>
        <Link href="/dashboards" className="view-all">All dashboards</Link>
      </div>
      {list.map((s, i) => (
        <Link key={s.slug} href={`/${s.slug}`} className="group block hover:bg-surface transition-colors">
          <div className="hairline hairline-left" style={{ ["--d" as string]: `${i * 60}ms` } as React.CSSProperties} />
          <div className="wrap flex items-center justify-between gap-6 py-2.5">
            <span className="font-playfair text-[34px] sm:text-[48px] leading-[1.15] tracking-[-0.02em] text-navy">
              {s.label}
            </span>
            <span className="hidden md:flex items-center gap-3 font-plex text-sm text-muted max-w-sm text-right">
              {s.descriptor}
              <span className="w-2.5 h-2.5 rounded-full shrink-0 transition-transform group-hover:scale-150" style={{ background: s.accentColor }} aria-hidden />
            </span>
          </div>
        </Link>
      ))}
      <div className="hairline hairline-left" />
    </section>
  );
}
