import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionHero from "@/components/SectionHero";
import StoryCard from "@/components/StoryCard";
import NewsletterStrip from "@/components/NewsletterStrip";
import SectionStrip from "@/components/SectionStrip";
import AnimalComparisons from "@/components/AnimalComparisons";
import SectionInfographics from "@/components/infographics";
import PosterGallery, { type Poster } from "@/components/PosterGallery";
import posterData from "@/lib/posters.json";
import { getSectionBySlug, sections } from "@/lib/sections";
import { getStoriesBySection } from "@/lib/stories";
import DashboardCard from "@/components/dashboards/DashboardCard";
import { getDashboardsBySection } from "@/lib/dashboards";
import { storyHref } from "@/lib/stories";
import { ld, pageMeta } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

const SECTION_FEATURES: Record<string, React.ComponentType> = {
  "animals-and-nature": AnimalComparisons,
};

interface Props {
  params: { section: string };
}

export async function generateStaticParams() {
  return sections.map((s) => ({ section: s.slug }));
}

export async function generateMetadata({ params }: Props) {
  const section = getSectionBySlug(params.section);
  if (!section) return {};
  return pageMeta({ title: `${section.label}: data stories and charts | SankhyaIQ`, description: `${section.descriptor}. Charts, dashboards and stories with sources, from SankhyaIQ.`, path: `/${section.slug}`, image: `section-${section.slug}` });
}

export default function SectionPage({ params }: Props) {
  const section = getSectionBySlug(params.section);
  if (!section) notFound();

  const stories = getStoriesBySection(section.slug);
  const sectionDashboards = getDashboardsBySection(section.slug);
  const posters = (posterData as Record<string, Poster[]>)[section.slug] ?? [];

  const SectionFeature = SECTION_FEATURES[section.slug];

  return (
    <>
      <JsonLd
        data={[
          ld.list({ title: section.label, description: section.descriptor, path: `/${section.slug}`, items: [...stories.map((s) => ({ name: s.title, path: storyHref(s) })), ...sectionDashboards.map((d) => ({ name: d.title, path: `/dashboards/${d.slug}` }))] }),
          ld.crumbs([["Home", "/"], [section.label, `/${section.slug}`]]),
        ]}
      />
      <Navbar />
      <SectionHero section={section}>
        <nav aria-label="On this page" className="mt-8 flex flex-wrap justify-center gap-2">
          {[
            ...(stories.length > 0 ? [{ href: "#stories", label: "Stories" }] : []),
            ...(sectionDashboards.length > 0 ? [{ href: "#dashboards", label: "Dashboards" }] : []),
            ...(posters.length > 0 ? [{ href: "#posters", label: `${posters.length} posters` }] : []),
            { href: "#infographics", label: "Ten infographics" },
            ...(SectionFeature ? [{ href: "#field-notes", label: "Field notes" }] : []),
          ].map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full border border-pill px-[18px] py-2 font-plex text-sm text-navy hover:bg-hover transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </SectionHero>

      <main className="wrap pt-[76px]">
        {/* Stories grid, Juice cards with illustrations */}
        {stories.length > 0 ? (
          <section id="stories" className="mb-[84px] scroll-mt-6" aria-labelledby="stories-heading">
            <div className="flex items-baseline justify-between mb-[34px]">
              <h2 id="stories-heading" className="!font-plex j-section-title !tracking-normal">Stories in {section.label}</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-x-7 gap-y-[54px]">
              {stories.map((story, i) => (
                <StoryCard key={story.slug} story={story} col={i % 5} showExcerpt={i % 5 === 0 || i % 5 === 3} />
              ))}
            </div>
          </section>
        ) : (
          <div className="text-center py-16 mb-16">
            <p className="font-playfair text-[40px] leading-[46px] text-navy mb-3">Stories coming soon</p>
            <p className="j-excerpt">
              The first stories for this section are in the works. The newsletter will say when they are out.
            </p>
          </div>
        )}

        {sectionDashboards.length > 0 && (
          <section id="dashboards" className="mb-[84px] scroll-mt-6" aria-labelledby="dash-heading">
            <div className="flex items-baseline justify-between mb-[34px]">
              <h2 id="dash-heading" className="!font-plex j-section-title !tracking-normal">Dashboards</h2>
              <Link href="/dashboards" className="j-view-all">View All</Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-[54px]">
              {sectionDashboards.map((d, i) => (
                <DashboardCard key={d.slug} d={d} col={i % 4} />
              ))}
            </div>
          </section>
        )}

        {posters.length > 0 && (
          <PosterGallery section={section.slug} accent={section.accentColor} label={section.label} posters={posters} />
        )}

        <SectionInfographics slug={section.slug} />

        {SectionFeature && <SectionFeature />}
      </main>

      <div className="mt-24">
        <SectionStrip exclude={section.slug} />
      </div>

      <NewsletterStrip />
      <Footer />
    </>
  );
}
