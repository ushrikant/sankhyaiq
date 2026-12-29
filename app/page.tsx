import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { Cards, StoryCard } from "@/components/Card";
import { ReturnsLead } from "@/components/play/lazy";
import { MONTH, Stroke, fmt, line, mLong } from "@/components/stage/kit";
import { boardFacts } from "@/lib/board";
import { formatDate, dashboards } from "@/lib/dashboards";
import { getRates, istDate } from "@/lib/live";
import { sections } from "@/lib/sections";
import { ld } from "@/lib/seo";
import { getStoriesBySection, stories } from "@/lib/stories";

export const metadata = { alternates: { canonical: "/" } };

const STORIES = ["income-tax-slabs-2026-27", "population-of-indian-states", "largest-economies-in-the-world", "electricity-bill-by-state"];
type Key = { href: string; name: string; now: string; was: string; when: string; pts?: number[] };

export default async function HomePage() {
  const f = boardFacts(await getRates());
  const last = (p: [string, number][]) => p[p.length - 1], up = (f.ev.now.v / f.ev.then - 1) * 100;
  const keys: Key[] = [
    { href: "/dashboards/inflation-tracker", name: "Inflation", now: `${fmt(last(f.inflation)[1], 1)}%`, was: `${fmt(f.inflation[0][1], 1)}% a year before`, when: mLong(last(f.inflation)[0]), pts: f.inflation.map((x) => x[1]) },
    { href: "/dashboards/jobs-pulse", name: "Unemployment", now: `${fmt(last(f.jobs)[1], 1)}%`, was: `${fmt(f.jobs[0][1], 1)}% a year before`, when: mLong(last(f.jobs)[0]), pts: f.jobs.map((x) => x[1]) },
    { href: "/dashboards/repo-rate", name: "RBI repo rate", now: `${fmt(f.repo.rate, 2)}%`, was: `${fmt(f.repo.steps[f.repo.steps.length - 2], 2)}% before the last change`, when: `Next decision ${formatDate(f.repo.next)}`, pts: f.repo.steps },
    { href: "/money-and-economy/gold-price-history-india", name: "Gold, 10 grams", now: `Rs ${fmt(Math.round((f.rates.goldGram * f.tax * 10) / 10) * 10)}`, was: "World price with duty and GST", when: istDate(f.rates.asOf) },
    { href: "/dashboards/digital-public-infrastructure", name: "UPI payments", now: `${fmt(last(f.upi)[1] * 100)} crore`, was: `${fmt(f.upi[0][1] * 100)} crore a year before`, when: mLong(last(f.upi)[0]), pts: f.upi.map((x) => x[1]) },
    { href: "/dashboards/ev-tracker", name: "EVs registered", now: `${fmt(f.ev.now.v / 1e5, 1)} lakh`, was: `Up ${fmt(up)}% on the year before`, when: `January to ${MONTH[f.ev.now.n - 1]} 2026` },
  ];
  return (
    <>
      <JsonLd data={ld.site()} />
      <Navbar />
      <main className="wrap">
        <header className="pt-10 sm:pt-12 pb-8">
          <h1 className="h-page">India, in numbers you can check</h1>
          <p className="t-lead mt-3 max-w-[62ch]">Charts and dashboards on money, people, places and nature. Every number names its source.</p>
        </header>
        <ReturnsLead lead />

        <section className="mt-16" aria-labelledby="keys">
          <h2 id="keys" className="h-part mb-6">India right now</h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-hair">
            {keys.map((k) => {
              const p = k.pts, lo = p ? Math.min(...p) : 0, hi = p ? Math.max(...p) : 1;
              return (
                <li key={k.name} className="border-r border-b border-hair">
                  <Link href={k.href} className="group flex h-full items-end justify-between gap-4 p-5 hover:bg-surface">
                    <span><span className="block font-plex text-base leading-5 font-semibold text-navy group-hover:text-cobalt">{k.name}</span><span className="block font-playfair text-[40px] leading-[44px] text-navy mt-2">{k.now}</span><span className="block font-plex text-base leading-5 text-muted mt-1">{k.was}</span><span className="t-meta block mt-1">{k.when}</span></span>
                    {p && <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-24 h-14 shrink-0 overflow-visible" aria-hidden><Stroke d={line(p.map((v, i) => [(i / (p.length - 1)) * 100, 95 - ((v - lo) / (hi - lo || 1)) * 90]))} c="#2360d8" w={2.5} /></svg>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="mt-16" aria-labelledby="looked-up">
          <div className="flex items-baseline justify-between gap-6 mb-6"><h2 id="looked-up" className="h-part">What India looks up most</h2><Link href="/dashboards" className="t-link shrink-0">All dashboards</Link></div>
          <Cards>{STORIES.map((s) => stories.find((x) => x.slug === s)!).map((s) => <StoryCard key={s.slug} story={s} />)}</Cards>
        </section>

        <section className="mt-16" aria-labelledby="topics" id="sections">
          <h2 id="topics" className="h-part mb-6">Pick a topic</h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-7">
            {sections.map((s) => {
              const n = getStoriesBySection(s.slug).length, d = dashboards.filter((x) => x.section === s.slug).length;
              return <li key={s.slug} className="border-t border-pill"><Link href={`/${s.slug}`} prefetch={false} className="group block py-4"><span className="h-card block group-hover:text-cobalt">{s.label}</span><span className="t-meta">{n} {n === 1 ? "story" : "stories"}{d ? `, ${d} ${d === 1 ? "dashboard" : "dashboards"}` : ""}</span></Link></li>;
            })}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
