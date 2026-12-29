import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { PageHero } from "@/components/SectionHero";
import NewsletterStrip from "@/components/NewsletterStrip";
import DashboardCard from "@/components/dashboards/DashboardCard";
import { dashboards } from "@/lib/dashboards";
import { sections } from "@/lib/sections";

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
      <PageHero
        eyebrow="Dashboards"
        title="Dashboards you can play with"
        descriptor="Three to make your own, then a tracker for every subject. Each one shows its sources and the date it was last checked."
        texture="money-and-economy"
      />
      <main className="wrap pt-[76px]">
        <section className="mb-[84px]" aria-labelledby="play-heading">
          <div className="border-t border-hair pt-2 mb-[34px]"><h2 id="play-heading" className="font-playfair text-[40px] leading-[48px] sm:text-[48px] sm:leading-[56px] tracking-[-1px] text-navy">Make it yours</h2></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-[54px]">{dashboards.filter((d) => d.play).map((d, i) => <DashboardCard key={d.slug} d={d} col={i} showExcerpt />)}</div>
        </section>
        {sections.map((s) => {
          const list = dashboards.filter((d) => d.section === s.slug && !d.play);
          if (!list.length) return null;
          return (
            <section key={s.slug} className="mb-[84px]">
              <div className="flex items-baseline justify-between gap-6 border-t border-hair pt-2 mb-[34px]">
                <h2 className="font-playfair text-[40px] leading-[48px] sm:text-[48px] sm:leading-[56px] tracking-[-1px] text-navy">{s.label}</h2>
                <Link href={`/${s.slug}`} className="j-view-all shrink-0">Section</Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-[54px]">
                {list.map((d, i) => (
                  <DashboardCard key={d.slug} d={d} col={i % 4} showExcerpt />
                ))}
              </div>
            </section>
          );
        })}
      </main>
      <NewsletterStrip />
      <Footer />
    </>
  );
}
