import type React from "react";
import type { Section } from "@/lib/sections";
import JImage from "@/components/JImage";
import { sectionImage } from "@/lib/images";

interface SectionHeroProps {
  section: Section;
}

// Juice masthead for every top level page: a very large display serif title that rises in,
// the descriptor set in capitals between two hairlines, and an optional illustration that wipes up.
export function PageHero({
  eyebrow, title, descriptor, image, children,
}: {
  eyebrow: string; title: string; descriptor: string; gradient?: string; accent?: string; texture?: string;
  image?: { src: string; alt: string }; children?: React.ReactNode;
}) {
  return (
    <section>
      <div className="wrap pt-12 sm:pt-[58px] text-center">
        <p className="j-meta mb-4">{eyebrow}</p>
        <div className="overflow-hidden pb-1.5">
          <h1 className="anim-rise inline-block font-playfair text-[56px] leading-[58px] sm:text-[92px] sm:leading-[94px] lg:text-[132px] lg:leading-[132px] tracking-[-2px] lg:tracking-[-5px] text-navy text-balance">
            {title}
          </h1>
        </div>
        <div className="relative mt-9 py-[14px]">
          <span className="anim-rule absolute top-0 inset-x-0 h-px bg-hair" aria-hidden />
          <p className="anim-fade font-plex text-[15px] leading-6 sm:text-lg sm:leading-6 uppercase tracking-[0.2px] text-muted">
            {descriptor}
          </p>
          <span className="anim-rule absolute bottom-0 inset-x-0 h-px bg-hair" aria-hidden />
        </div>
        {children && <div className="anim-fade flex justify-center">{children}</div>}
      </div>
      {image && (
        <div className="wrap mt-11">
          <div className="anim-wipe max-w-[780px] mx-auto">
            <JImage src={image.src} alt={image.alt} height={460} ground="#bfae94" priority sizes="(min-width: 840px) 780px, 100vw" />
          </div>
        </div>
      )}
    </section>
  );
}

export default function SectionHero({ section, children }: SectionHeroProps & { children?: React.ReactNode }) {
  return (
    <PageHero eyebrow="Section" title={section.label} descriptor={section.descriptor} image={sectionImage(section.slug)}>
      {children}
    </PageHero>
  );
}
