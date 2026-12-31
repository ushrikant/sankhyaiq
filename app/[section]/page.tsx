import { notFound } from "next/navigation";
import Link from "next/link";
import nextDynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Forward from "@/components/Forward";
import PageHead from "@/components/PageHead";
import { Cards, DashboardCard, StoryCard } from "@/components/Card";
import IndiaREChart from "@/components/IndiaREChart";
import AnimalComparisons from "@/components/AnimalComparisons";
import Panel from "@/components/stage/Panel";
import { T } from "@/components/stage/themes";
import { SETS } from "@/components/infographics";
import posterData from "@/lib/posters.json";
import { getSectionBySlug, sections } from "@/lib/sections";
import { getStoriesBySection, storyHref } from "@/lib/stories";
import { getDashboardsBySection } from "@/lib/dashboards";
import { ld, pageMeta } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

const waiting = () => <div className="h-[420px]" />;
const MortalityMap = nextDynamic(() => import("@/components/MortalityMap"), { ssr: false, loading: waiting });

// A chart that belongs to the whole topic.
const FEATURES: Record<string, React.ComponentType> = {
  "animals-and-nature": AnimalComparisons,
  "people-and-society": () => <Panel theme={T.sand} headClass="max-w-[40ch]" title="A larger share of children now reach five in all 200 countries with data" deck="Share of children who die before age five, by country, 1950 to 2024. A tick means 4% or fewer." source="Gapminder and UN IGME, through Our World in Data."><MortalityMap /></Panel>,
  "auto-and-ev": () => <Panel theme={T.sand} headClass="max-w-[40ch]" title="India's solar power grew from 3 GW to 168 GW in 12 years" deck="Renewable power capacity in gigawatts on 31 March each year, with the latest month last. Large hydro, 52 GW, is left out." source="Ministry of New and Renewable Energy, year wise achievements and progress on 31 August 2026."><IndiaREChart /></Panel>,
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
  const stories = getStoriesBySection(section.slug), boards = getDashboardsBySection(section.slug);
  const posters = (posterData as Record<string, unknown[]>)[section.slug] ?? [];
  const Feature = FEATURES[section.slug];
  return (
    <>
      <JsonLd
        data={[
          ld.list({ title: section.label, description: section.descriptor, path: `/${section.slug}`, items: [...stories.map((s) => ({ name: s.title, path: storyHref(s) })), ...boards.map((d) => ({ name: d.title, path: `/dashboards/${d.slug}` }))] }),
          ld.crumbs([["Home", "/"], [section.label, `/${section.slug}`]]),
        ]}
      />
      <Forward to={`/gallery/${section.slug}`} />
      <Navbar />
      <PageHead title={section.label} text={section.descriptor} />
      <main className="wrap grid gap-16">
        {stories.length > 0 && <section id="stories" aria-label="Stories"><Cards>{stories.map((s) => <StoryCard key={s.slug} story={s} />)}</Cards></section>}
        {boards.length > 0 && <section id="dashboards" aria-labelledby="dash"><h2 id="dash" className="h-part mb-6">Dashboards</h2><Cards>{boards.map((d) => <DashboardCard key={d.slug} d={d} />)}</Cards></section>}
        {Feature && <Feature />}
        <p className="border-t border-pill pt-5"><Link href={`/gallery/${section.slug}`} className="t-link">See {posters.length ? `${posters.length} posters and ` : ""}{SETS[section.slug]?.plates.length ?? 0} infographics on {section.label}</Link></p>
      </main>
      <Footer />
    </>
  );
}
