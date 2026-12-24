import type React from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JImage from "@/components/JImage";
import LatestStories from "@/components/LatestStories";
import NewsletterStrip from "@/components/NewsletterStrip";
import SectionStrip from "@/components/SectionStrip";
import DashboardCard from "@/components/dashboards/DashboardCard";
import { Plate } from "@/components/infographics/kit";
import { SETS } from "@/components/infographics";
import { dashboards } from "@/lib/dashboards";
import { getSectionBySlug } from "@/lib/sections";
import { getFeaturedStories, storyHref, stories } from "@/lib/stories";
import { storyImage } from "@/lib/images";
import { ld } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import MostSearched, { MOST_SEARCHED } from "@/components/MostSearched";

export const metadata = { alternates: { canonical: "/" } };

const MortalityMap = dynamic(() => import("@/components/MortalityMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-64 lg:h-80 rounded-[6px] bg-surface flex items-center justify-center">
      <p className="font-plex text-sm text-muted animate-pulse">Loading world data…</p>
    </div>
  ),
});

const IndiaREChart = dynamic(() => import("@/components/IndiaREChart"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[420px] rounded-[6px] bg-paper/60 flex items-center justify-center">
      <p className="font-plex text-sm text-muted animate-pulse">Loading energy data…</p>
    </div>
  ),
});

// One gallery from each of these sections fills the home page Infographic Gallery.
const GALLERY_PICKS = ["world-and-india", "animals-and-nature", "money-and-economy", "science-and-space"];

function SectionHead({ id, title, href, label = "View All" }: { id?: string; title: string; href?: string; label?: string }) {
  return (
    <div className="flex items-baseline justify-between mb-[34px]">
      <h2 id={id} className="!font-plex j-section-title !tracking-normal">{title}</h2>
      {href && <Link href={href} className="j-view-all">{label}</Link>}
    </div>
  );
}

export default function HomePage() {
  const [leftLead, rightLead] = getFeaturedStories();
  const picked = new Set(MOST_SEARCHED.map((m) => m[0]));
  const latest = stories.filter((s) => s !== leftLead && s !== rightLead && !picked.has(s.slug));

  return (
    <>
      <JsonLd data={ld.site()} />
      <Navbar />

      <main>
        {/* Masthead */}
        <section className="wrap pt-12 sm:pt-[58px] text-center" aria-label="Masthead">
          <div className="overflow-hidden pb-1.5">
            <h1 className="anim-rise inline-block font-playfair text-[76px] leading-[80px] sm:text-[112px] sm:leading-[112px] lg:text-[132px] lg:leading-[132px] tracking-[-3px] lg:tracking-[-5px] text-navy">
              SankhyaIQ
            </h1>
          </div>
          <div className="relative mt-9 py-[14px]">
            <span className="anim-rule absolute top-0 inset-x-0 h-px bg-hair" aria-hidden />
            <p className="anim-fade font-plex text-[13px] leading-5 sm:text-lg sm:leading-6 uppercase tracking-[0.2px] text-muted">
              India&apos;s home for data stories. Numbers made visual. Facts made beautiful.
            </p>
            <span className="anim-rule absolute bottom-0 inset-x-0 h-px bg-hair" aria-hidden />
          </div>
        </section>

        {/* Lead band: the renewables chart in the tan frame, two illustrated stories either side */}
        <section className="mt-11" aria-label="Featured story">
          <div className="hairline hairline-center" data-draw />
          <div className="wrap pt-11 pb-[52px]">
            <div className="grid grid-cols-1 lg:grid-cols-[250px_minmax(0,1fr)_250px] gap-8 items-start">
              {leftLead && (
                <Link href={storyHref(leftLead)} aria-label={leftLead.title} className="j-card order-2 lg:order-1 block anim-wipe-2">
                  <JImage src={storyImage(leftLead.slug)?.src} alt={storyImage(leftLead.slug)?.alt ?? leftLead.title} height={196} priority sizes="250px" />
                  <p className="j-meta mt-3 lg:hidden">{leftLead.title}</p>
                </Link>
              )}

              <div className="order-1 lg:order-2 min-w-0">
                <div className="anim-wipe rounded-[6px] bg-tan p-3 sm:p-7">
                  <div className="rounded-[4px] bg-paper p-4 sm:p-6">
                    <IndiaREChart />
                  </div>
                </div>
                <h2 className="mt-6 font-playfair text-[28px] leading-[34px] sm:text-[32px] sm:leading-[39px] tracking-[-0.5px] text-navy text-center text-balance">
                  India&apos;s renewable power capacity, 2014 to 2026
                </h2>
                <p className="j-meta mt-[26px] text-center">
                  By SankhyaIQ &bull; Gigawatts on 31 March each year, latest 31 August 2026 &bull; Excludes large hydro (52.1 GW) &bull; Data from{" "}
                  <a href="https://mnre.gov.in/en/year-wise-achievement/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-navy">
                    MNRE
                  </a>
                </p>
              </div>

              {rightLead && (
                <Link href={storyHref(rightLead)} aria-label={rightLead.title} className="j-card order-3 block anim-wipe-3">
                  <JImage src={storyImage(rightLead.slug)?.src} alt={storyImage(rightLead.slug)?.alt ?? rightLead.title} height={196} priority sizes="250px" />
                  <p className="j-meta mt-3 lg:hidden">{rightLead.title}</p>
                </Link>
              )}
            </div>
          </div>
          <div className="hairline hairline-center" data-draw />
        </section>

        <MostSearched />

        {/* Latest stories */}
        <section className="wrap pt-[76px] pb-[84px]" id="latest" aria-labelledby="latest-heading">
          <SectionHead id="latest-heading" title="Latest Stories" href="#sections" />
          <LatestStories stories={latest} />
        </section>

        {/* Section index */}
        <SectionStrip />

        {/* Dashboards */}
        <section className="wrap pt-[68px]" aria-labelledby="dashboards-heading">
          <SectionHead id="dashboards-heading" title="Dashboards" href="/dashboards" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-[54px]">
            {dashboards.slice(0, 8).map((d, i) => (
              <DashboardCard key={d.slug} d={d} col={i % 4} />
            ))}
          </div>
        </section>

        {/* Infographic gallery: each card previews a real plate on the Juice tan ground */}
        <section className="wrap pt-16" aria-labelledby="infographics-heading">
          <SectionHead id="infographics-heading" title="Infographic Gallery" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-7 gap-y-[54px]">
            {GALLERY_PICKS.map((slug, i) => {
              const set = SETS[slug];
              const plate = set?.plates.find((p) => !p.wide);
              const section = getSectionBySlug(slug);
              if (!set || !plate) return null;
              return (
                <Link key={slug} href={`/${slug}#infographics`} className="j-card flex flex-col" data-reveal data-col={i % 2}>
                  <div className="j-frame j-parallax h-[418px] bg-info">
                    <div className="j-par-inner absolute inset-x-5 sm:inset-x-8 top-8 pointer-events-none select-none" aria-hidden>
                      <Plate
                        id={`home-plate-${i + 1}`}
                        n={i + 1}
                        topic={plate.topic}
                        title={plate.title}
                        deck={plate.deck}
                        takeaway={plate.takeaway}
                        source={plate.source}
                        tone={plate.tone ?? (i % 2 === 0 ? "blue" : "green")}
                      >
                        {plate.visual}
                      </Plate>
                    </div>
                    <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-info to-transparent" aria-hidden />
                  </div>
                  <h3 className="j-headline mt-[18px]">{set.meta.title}</h3>
                  <p className="j-meta mt-[14px]">By SankhyaIQ &bull; {section?.label} &bull; Ten infographics</p>
                </Link>
              );
            })}
          </div>
        </section>

        {/* World map feature, in the same tan frame as the lead */}
        <section className="wrap pt-[76px]" aria-labelledby="map-heading">
          <SectionHead id="map-heading" title="Child mortality across the world, 1950 to 2024" />
          <div className="rounded-[6px] bg-tan p-3 sm:p-7">
            <div className="rounded-[4px] bg-paper p-3 sm:p-5">
              <MortalityMap />
            </div>
          </div>
          <p className="j-meta mt-4 text-right">
            Deaths before age five per 1,000 live births &bull; Data from UN IGME via{" "}
            <a href="https://childmortality.org/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-navy">
              childmortality.org
            </a>
          </p>
        </section>
      </main>

      <NewsletterStrip />
      <Footer />
    </>
  );
}
