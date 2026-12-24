import Link from "next/link";
import { getSectionBySlug } from "@/lib/sections";
import { storyHref, type Story } from "@/lib/stories";
import TipLayer from "@/components/stage/TipLayer";
import { BrandMark } from "@/components/stage/Panel";
import { T } from "@/components/stage/themes";
import { TigerStripeChart } from "@/components/stories/animals";

// The chart shown on the home page for the current Chart of the Day story.
// Add an entry here when a new story is marked chartOfDay in lib/stories.ts.
const CHARTS: Record<string, { caption: string; source: string; node: React.ReactNode }> = {
  "every-big-cat-in-india-mapped": {
    caption: "India's wild tigers. Every stripe is about 100",
    source: "NTCA and Wildlife Institute of India, All India Tiger Estimation",
    node: <TigerStripeChart className="h-[230px] sm:h-[300px]" />,
  },
};

export default function ChartOfTheDay({ story }: { story: Story }) {
  const section = getSectionBySlug(story.section);
  const chart = CHARTS[story.slug];

  return (
    <div className="rounded-md bg-[#fffef9] border border-hair overflow-hidden">
      <div className="flex flex-col lg:flex-row">
        <div className="lg:w-1/2 p-6 lg:p-8" style={{ background: T.sand.ground, color: T.sand.ink }}>
          <p className="font-plex text-[15px] mb-2">Chart of the day</p>
          {chart ? (
            <>
              <p className="font-playfair text-[28px] leading-[31px] mb-5">{chart.caption}</p>
              <TipLayer>{chart.node}</TipLayer>
              <div className="flex items-end justify-between gap-4 mt-5"><p className="font-plex text-[13px] leading-[18px]">Source: {chart.source}</p><BrandMark theme={T.sand} /></div>
            </>
          ) : (
            <p className="font-playfair text-5xl text-navy">{story.kicker}</p>
          )}
        </div>

        <div className="lg:w-1/2 p-8 flex flex-col justify-center gap-4">
          {section && (
            <p className="eyebrow inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full" style={{ background: section.accentColor }} aria-hidden />
              {section.label}
            </p>
          )}
          <h2 className="font-playfair text-[34px] lg:text-[44px] text-navy leading-[1.05] text-balance">{story.title}</h2>
          <p className="font-plex text-base text-muted leading-relaxed">{story.excerpt}</p>
          <div className="flex items-center gap-4">
            <Link
              href={storyHref(story)}
              className="pill-btn"
            >
              Read the story
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
            <span className="font-plex text-sm text-muted">{story.readTime} min read</span>
          </div>
        </div>
      </div>
    </div>
  );
}
