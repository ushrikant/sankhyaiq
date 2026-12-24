import type { StorySeo } from "@/lib/story-seo";

// The answer in three sentences, before the charts.
export function ShortAnswer({ text }: { text: string }) {
  return (
    <section aria-labelledby="short-answer" className="mb-10 rounded-[6px] bg-[#15135c] text-white px-6 py-6 sm:px-8 sm:py-7">
      <h2 id="short-answer" className="font-playfair text-[28px] leading-8">The short answer</h2>
      <p className="font-plex text-[17px] leading-[28px] mt-2">{text}</p>
    </section>
  );
}

export function StoryFaq({ faqs }: { faqs: StorySeo["faqs"] }) {
  return (
    <section aria-labelledby="questions" className="mt-16">
      <h2 id="questions" className="font-playfair text-[34px] leading-[38px] tracking-[-0.5px] text-navy mb-2">Questions people ask</h2>
      <dl>
        {faqs.map((f) => (
          <div key={f.q} className="border-t border-hair py-5">
            <dt className="font-plex text-[17px] leading-6 font-semibold text-navy">{f.q}</dt>
            <dd className="font-plex text-base sm:text-[17px] leading-relaxed text-navy/85 mt-1.5">{f.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
