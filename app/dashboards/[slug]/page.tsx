import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import PageHead from "@/components/PageHead";
import Footer from "@/components/Footer";
import DataSources from "@/components/DataSources";
import ShareButtons from "@/components/ShareButtons";
import { dashboardBodies } from "@/components/dashboards";
import { dashboards, formatDate, getDashboard } from "@/lib/dashboards";
import { getSectionBySlug } from "@/lib/sections";
import { ld, pageMeta } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

interface Props {
  params: { slug: string };
}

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

  return (
    <>
      <JsonLd
        data={[
          ld.dashboard({ title: d.title, description: d.excerpt, path: `/dashboards/${d.slug}`, image: `dashboard-${d.slug}`, updated: d.updated, sources: d.sources }),
          ld.crumbs([["Home", "/"], ["Dashboards", "/dashboards"], [d.title, `/dashboards/${d.slug}`]]),
        ]}
      />
      <Navbar />
      <PageHead title={d.title} text={d.excerpt} over={<><Link href="/dashboards" className="text-cobalt hover:underline underline-offset-4">Dashboards</Link>{section && <>, <Link href={`/${section.slug}`} className="text-cobalt hover:underline underline-offset-4">{section.label}</Link></>}</>} />

      <main className="wrap">
        <Body />
        <ShareButtons title={d.title} url={`https://www.sankhyaiq.in/dashboards/${d.slug}`} />
        <DataSources sources={d.sources} />
        <p className="mt-8 t-meta">
          Figures were last checked against the sources above on {formatDate(d.updated)}. Refresh cycle: {d.cadence}.
        </p>
      </main>

      <Footer />
    </>
  );
}
