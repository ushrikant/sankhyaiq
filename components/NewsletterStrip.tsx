import Link from "next/link";
import { site } from "@/lib/site";

// Newsletter band between two hairlines. Shows the Beehiiv form only once a real embed URL is set,
// so visitors never see a form that does not actually subscribe them.
export default function NewsletterStrip() {
  return (
    <section className="mt-24 mb-10" aria-label="Newsletter">
      <div className="hairline" />
      <div className="wrap py-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
        <div className="max-w-xl">
          <p className="eyebrow mb-3">Weekly newsletter</p>
          <h2 className="font-playfair text-[34px] sm:text-[42px] leading-[1.05] text-navy">One data story in your inbox every week.</h2>
          <p className="font-plex text-base text-muted mt-3 leading-relaxed">No noise, no roundups. One chart, one story, one insight. Free, every Friday.</p>
        </div>
        {site.beehiivEmbedUrl ? (
          <iframe
            src={site.beehiivEmbedUrl}
            title="Subscribe to the SankhyaIQ newsletter"
            className="w-full max-w-md"
            height={52}
            frameBorder={0}
            scrolling="no"
            style={{ background: "transparent" }}
          />
        ) : (
          <Link href="/newsletter" className="pill-btn self-start lg:self-auto">
            Launching soon. See what is coming
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" aria-hidden>
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="13 6 19 12 13 18" />
            </svg>
          </Link>
        )}
      </div>
      <div className="hairline" />
    </section>
  );
}
