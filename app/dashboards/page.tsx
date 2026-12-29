import { pageMeta } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHead from "@/components/PageHead";
import { Cards, DashboardCard } from "@/components/Card";
import { dashboards } from "@/lib/dashboards";

export const metadata = pageMeta({
  title: "India data dashboards: inflation, jobs, EVs, monsoon | SankhyaIQ",
  description: "Trackers and rankings for India and the world. Headline numbers, charts, the full table and the source on every dashboard.",
  path: "/dashboards",
  image: "dashboards",
});

export default function DashboardsIndex() {
  return (
    <>
      <Navbar />
      <PageHead title="Dashboards" text="Each one shows its sources and the date it was last checked." />
      <main className="wrap grid gap-16">
        <section aria-labelledby="play"><h2 id="play" className="h-part mb-6">Make them your own</h2><Cards>{dashboards.filter((d) => d.play).map((d) => <DashboardCard key={d.slug} d={d} long />)}</Cards></section>
        <section aria-labelledby="track"><h2 id="track" className="h-part mb-6">Trackers</h2><Cards>{dashboards.filter((d) => !d.play).map((d) => <DashboardCard key={d.slug} d={d} />)}</Cards></section>
      </main>
      <Footer />
    </>
  );
}
