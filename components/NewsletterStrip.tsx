import Link from "next/link";
import { site } from "@/lib/site";

// Juice newsletter band between two hairlines: copy on the left, the signup on the right.
// The Beehiiv form shows only once a real embed URL is set, so no one sees a form that does not subscribe them.
export default function NewsletterStrip() {
  return (
    <section className="mt-24 mb-[86px]" aria-label="Newsletter" data-draw>
      <div className="hairline hairline-center" />
      <div className="wrap py-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 lg:gap-10">
        <p className="font-plex text-lg leading-6 text-muted max-w-[440px]">
          Get the stories that matter, straight to your inbox. One chart, one story, every Friday. No spam, just clear data.
        </p>
        {site.beehiivEmbedUrl ? (
          <iframe
            src={site.beehiivEmbedUrl}
            title="Subscribe to the SankhyaIQ newsletter"
            className="w-full max-w-[488px]"
            height={60}
            frameBorder={0}
            scrolling="no"
            style={{ background: "transparent" }}
          />
        ) : (
          <div className="flex items-center gap-5">
            <p className="font-playfair text-[28px] leading-8 text-navy">Launching soon</p>
            <Link href="/newsletter" className="j-btn group">
              <span>Find out more</span>
              <svg viewBox="0 0 24 24" className="w-4 h-4 transition-transform group-hover:translate-x-[3px]" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" aria-hidden>
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="13 6 19 12 13 18" />
              </svg>
            </Link>
          </div>
        )}
      </div>
      <div className="hairline hairline-center" />
    </section>
  );
}
