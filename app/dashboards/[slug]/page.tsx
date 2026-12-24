import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import JImage from "@/components/JImage";
import { dashboardImage } from "@/lib/images";
import Footer from "@/components/Footer";
import DataSources from "@/components/DataSources";
import ShareButtons from "@/components/ShareButtons";
import NewsletterStrip from "@/components/NewsletterStrip";
import { dashboardBodies } from "@/components/dashboards";
import { dashboards, formatDate, getDashboard } from "@/lib/dashboards";
import { getSectionBySlug } from "@/lib/sections";
import { ld, pageMeta } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

interface Props {
  params: { slug: string };
}

// Dashboards rebuilt in the full width colour panel design. The live graphic takes the place of the header illustration.
const REVAMPED = new Set(dashboards.map((d) => d.slug));

export const dynamicParams = false;

export function generateStaticParams() {
  return dashboards.map((d) => ({ slug: d.slug }));
}

export function generateMetadata({ params }: Props) {
  const d = getDashboard(params.slug);
  if (!d) return {};
  return pageMeta({ title: `${d.title} | SankhyaIQ`, description: d.excerpt, path: `/dashboards/${d.slug}`, image: `dashboard-${d.slug}` });
}

export default function DashboardPage({ params }: Props) {
  const d = getDashboard(params.slug);
  const Body = dashboardBodies[params.slug];
  if (!d || !Body) notFound();
  const section = getSectionBySlug(d.section);
  const revamped = REVAMPED.has(d.slug);
  const illo = revamped ? undefined : dashboardImage(d.slug);

  return (
    <>
      <JsonLd
        data={[
          ld.dashboard({ title: d.title, description: d.excerpt, path: `/dashboards/${d.slug}`, image: `dashboard-${d.slug}`, updated: d.updated, sources: d.sources }),
          ld.crumbs([["Home", "/"], ["Dashboards", "/dashboards"], [d.title, `/dashboards/${d.slug}`]]),
        ]}
      />
      <Navbar />
      <header>
        <div className="max-w-[1000px] mx-auto px-5 sm:px-7 pt-12 sm:pt-[58px] text-center">
          <p className="j-meta">
            <Link href="/dashboards" className="hover:text-navy">Dashboards</Link>
            {section && (
              <>
                {" "}&bull;{" "}
                <Link href={`/${section.slug}`} className="hover:text-navy">{section.label}</Link>
              </>
            )}
            {" "}&bull; Refreshed {d.cadence}
          </p>
          <div className="overflow-hidden pb-1.5 mt-5">
            <h1 className="anim-rise font-playfair text-[44px] leading-[48px] sm:text-[64px] sm:leading-[66px] lg:text-[76px] lg:leading-[78px] tracking-[-1.5px] text-navy text-balance">{d.title}</h1>
          </div>
          <p className="anim-fade j-excerpt !text-lg !leading-7 mt-6 max-w-3xl mx-auto">{d.excerpt}</p>
        </div>
        {illo && (
          <div className="px-5 sm:px-7 mt-10">
            <div className="anim-wipe max-w-[780px] mx-auto">
              <JImage src={illo.src} alt={illo.alt} height={400} ground="#e1ddcf" priority sizes="(min-width: 840px) 780px, 100vw" />
            </div>
          </div>
        )}
        {!revamped && <div className="hairline hairline-center mt-12" data-draw />}
      </header>

      <main className={revamped ? "wrap py-10" : "max-w-5xl mx-auto px-4 sm:px-6 py-10"}>
        <Body />
        <ShareButtons title={d.title} url={`https://www.sankhyaiq.in/dashboards/${d.slug}`} />
        <DataSources sources={d.sources} />
        <p className="mt-8 font-plex text-xs text-muted leading-relaxed">
          Figures were last checked against the sources above on {formatDate(d.updated)}. Refresh cycle: {d.cadence}.
        </p>
      </main>

      <NewsletterStrip />
      <Footer />
    </>
  );
}
