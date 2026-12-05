import Link from "next/link";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StoryCard, { StoryThumb } from "@/components/StoryCard";
import ChartOfTheDay from "@/components/ChartOfTheDay";
import NewsletterStrip from "@/components/NewsletterStrip";
import SectionStrip from "@/components/SectionStrip";
import DashboardCard from "@/components/dashboards/DashboardCard";
import { Plate } from "@/components/infographics/kit";
import { SETS } from "@/components/infographics";
import { dashboards } from "@/lib/dashboards";
import { getSectionBySlug } from "@/lib/sections";
import { getChartOfDay, getFeaturedStories, storyHref, stories } from "@/lib/stories";

const MortalityMap = dynamic(() => import("@/components/MortalityMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-64 lg:h-80 rounded-md bg-surface flex items-center justify-center">
      <p className="font-plex text-sm text-muted animate-pulse">Loading world data…</p>
    </div>
  ),
});

const IndiaREChart = dynamic(() => import("@/components/IndiaREChart"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-72 rounded-md bg-surface flex items-center justify-center">
      <p className="font-plex text-sm text-muted animate-pulse">Loading energy data…</p>
    </div>
  ),
});

// One plate from each of these sections fills the home page gallery.
const GALLERY_PICKS = ["world-and-india", "animals-and-nature", "money-and-economy", "science-and-space"];

function SectionHead({ title, href, label = "View all" }: { title: string; href?: string; label?: string }) {
  return (
    <div className="flex items-baseline justify-between mb-8">
      <h2 className="!font-plex text-base !tracking-normal text-navy">{title}</h2>
      {href && <Link href={href} className="view-all">{label}</Link>}
    </div>
  );
}

export default function HomePage() {
  const chartOfDay = getChartOfDay();
  const featured = getFeaturedStories().filter((s) => s.slug !== chartOfDay?.slug);
  const [leftLead, rightLead] = featured;
  const latest = stories.filter((s) => s !== leftLead && s !== rightLead).slice(0, 10);

  const galleryPlates = GALLERY_PICKS.flatMap((slug) => {
    const plate = SETS[slug]?.plates.find((p) => !p.wide);
    return plate ? [{ slug, plate }] : [];
  });

  return (
    <>
      <Navbar />

      <main>
        {/* Masthead */}
        <section className="wrap pt-12 sm:pt-16 text-center" aria-label="Masthead">
          <div className="overflow-hidden pb-2">
            <h1 className="anim-rise font-playfair text-[72px] sm:text-[112px] lg:text-[150px] leading-[0.95] tracking-[-0.04em] text-navy">
              SankhyaIQ
            </h1>
          </div>
          <div className="relative mt-8 py-3.5">
            <div className="hairline absolute top-0 inset-x-0" style={{ ["--d" as string]: "350ms" } as React.CSSProperties} />
            <p className="anim-fade font-plex text-[13px] sm:text-[17px] leading-6 uppercase tracking-[0.05em] text-muted">
              India&apos;s home for data stories. Numbers made visual. Facts made beautiful.
            </p>
            <div className="hairline absolute bottom-0 inset-x-0" style={{ ["--d" as string]: "350ms" } as React.CSSProperties} />
          </div>
        </section>

        {/* Lead band: renewables chart in the centre, two featured stories either side */}
        <section className="mt-10" aria-label="Featured">
          <div className="hairline" />
          <div className="wrap py-10 lg:py-12">
            <div className="grid grid-cols-1 lg:grid-cols-[240px_minmax(0,1fr)_240px] gap-8 lg:gap-8 items-start">
              {leftLead && (
                <Link href={storyHref(leftLead)} className="card group order-2 lg:order-1 anim-wipe-2 block">
                  <StoryThumb story={leftLead} height={196} />
                  <h3 className="card-title mt-4 !text-[21px] !leading-[26px]">{leftLead.title}</h3>
                  <p className="eyebrow mt-3">{getSectionBySlug(leftLead.section)?.label}</p>
                </Link>
              )}

              <div className="order-1 lg:order-2 min-w-0">
                <div className="anim-wipe rounded-md bg-[#fffef9] border border-hair p-4 sm:p-6">
                  <IndiaREChart />
                </div>
                <h2 className="mt-6 font-playfair text-[30px] sm:text-[36px] leading-[1.1] text-navy text-center text-balance">
                  India&apos;s renewable power capacity, 2014 to 2026
                </h2>
                <p className="eyebrow mt-4 text-center">
                  Gigawatts on 31 March each year, latest 31 August 2026 &bull; Excludes large hydro (52.1 GW) &bull; Data from{" "}
                  <a href="https://mnre.gov.in/en/year-wise-achievement/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-navy">
                    MNRE
                  </a>
                </p>
              </div>

              {rightLead && (
                <Link href={storyHref(rightLead)} className="card group order-3 anim-wipe-3 block">
                  <StoryThumb story={rightLead} height={196} />
                  <h3 className="card-title mt-4 !text-[21px] !leading-[26px]">{rightLead.title}</h3>
                  <p className="eyebrow mt-3">{getSectionBySlug(rightLead.section)?.label}</p>
                </Link>
              )}
            </div>
          </div>
          <div className="hairline" />
        </section>

        {/* Latest stories */}
        <section className="wrap pt-20" id="stories" aria-label="Latest stories">
          <SectionHead title="Latest stories" href="#sections" label="Browse sections" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-x-7 gap-y-14">
            {latest.map((story) => (
              <StoryCard key={story.slug} story={story} showExcerpt={false} />
            ))}
          </div>
        </section>

        {/* Chart of the day */}
        {chartOfDay && (
          <section className="wrap pt-24" aria-label="Chart of the day">
            <SectionHead title="Chart of the day" />
            <ChartOfTheDay story={chartOfDay} />
          </section>
        )}

        {/* Section index */}
        <div id="sections" className="scroll-mt-28">
          <SectionStrip />
        </div>

        {/* Dashboards */}
        <section className="wrap pt-20" aria-label="Dashboards">
          <SectionHead title="Dashboards" href="/dashboards" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-14">
            {dashboards.slice(0, 8).map((d) => (
              <DashboardCard key={d.slug} d={d} />
            ))}
          </div>
        </section>

        {/* Infographic gallery: one real plate from four sections */}
        <section className="wrap pt-24" aria-label="Infographic gallery">
          <SectionHead title="Infographic gallery" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            {galleryPlates.map(({ slug, plate }, i) => {
              const section = getSectionBySlug(slug);
              return (
                <div key={slug} className="flex flex-col gap-3 [&>article]:flex-1">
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
                  <Link href={`/${slug}#infographics`} className="view-all self-start">
                    Ten infographics on {section?.label}
                  </Link>
                </div>
              );
            })}
          </div>
        </section>

        {/* World map feature */}
        <section className="wrap pt-24" aria-label="Child mortality map">
          <SectionHead title="Child mortality across the world, 1950 to 2024" />
          <div className="rounded-md bg-[#fffef9] border border-hair p-3 sm:p-5">
            <MortalityMap />
          </div>
          <p className="eyebrow mt-4 text-right">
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
