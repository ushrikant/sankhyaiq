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
import { getSectionBySlug, sections } from "@/lib/sections";
import { getStoriesBySection } from "@/lib/stories";
import DashboardCard from "@/components/dashboards/DashboardCard";
import { getDashboardsBySection } from "@/lib/dashboards";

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
  return {
    title: `${section.label} | SankhyaIQ`,
    description: section.descriptor,
  };
}

export default function SectionPage({ params }: Props) {
  const section = getSectionBySlug(params.section);
  if (!section) notFound();

  const stories = getStoriesBySection(section.slug);
  const sectionDashboards = getDashboardsBySection(section.slug);


  const SectionFeature = SECTION_FEATURES[section.slug];

  return (
    <>
      <Navbar />
      <SectionHero section={section}>
        <nav aria-label="On this page" className="mt-7 flex flex-wrap justify-center gap-2">
          {[
            { href: "#infographics", label: "Ten infographics" },
            ...(SectionFeature ? [{ href: "#field-notes", label: "Field notes" }] : []),
            ...(sectionDashboards.length > 0 ? [{ href: "#dashboards", label: "Dashboards" }] : []),
            ...(stories.length > 0 ? [{ href: "#stories", label: "Stories" }] : []),
          ].map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full border border-pill bg-paper px-4 py-1.5 font-plex text-sm text-navy hover:bg-surface hover:border-navy transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </SectionHero>

      <main className="wrap pt-16">
        <SectionInfographics slug={section.slug} />

        {SectionFeature && <SectionFeature />}

        {sectionDashboards.length > 0 && (
          <section id="dashboards" className="mb-16 scroll-mt-24">
            <div className="flex items-baseline justify-between mb-8">
              <h2 className="!font-plex text-base !tracking-normal text-navy">Dashboards</h2>
              <Link href="/dashboards" className="view-all">All dashboards</Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-14">
              {sectionDashboards.map((d) => (
                <DashboardCard key={d.slug} d={d} />
              ))}
            </div>
          </section>
        )}

        {/* Stories grid */}
        {stories.length > 0 ? (
          <section id="stories" className="mb-16 scroll-mt-24">
            <h2 className="!font-plex text-base !tracking-normal text-navy mb-8">
              Stories in {section.label}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-14">
              {stories.map((story) => (
                <StoryCard key={story.slug} story={story} />
              ))}
            </div>
          </section>
        ) : (
          <div className="text-center py-24">
            <p className="font-playfair text-4xl text-navy mb-3">Stories coming soon</p>
            <p className="font-plex text-muted text-base">
              We are working on the first stories for this section. Subscribe to the newsletter to be notified.
            </p>
          </div>
        )}

      </main>

      <SectionStrip exclude={section.slug} />

      <NewsletterStrip />
      <Footer />
    </>
  );
}
