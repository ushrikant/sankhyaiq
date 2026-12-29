import type { StorySeo } from "@/lib/story-seo";

// The answer in three sentences, before the charts.
export function ShortAnswer({ text }: { text: string }) {
  return (
    <section aria-labelledby="short-answer" className="mb-10 border-l-[3px] border-cobalt bg-surface px-5 py-5 sm:px-7 sm:py-6">
      <h2 id="short-answer" className="h-card">The short answer</h2>
      <p className="font-plex text-lg leading-7 mt-2 text-navy">{text}</p>
    </section>
  );
}

export function StoryFaq({ faqs }: { faqs: StorySeo["faqs"] }) {
  return (
    <section aria-labelledby="questions" className="mt-16">
      <h2 id="questions" className="h-part mb-3">Questions people ask</h2>
      <dl>
        {faqs.map((f) => (
          <div key={f.q} className="border-t border-hair py-5">
            <dt className="font-plex text-base leading-6 font-semibold text-navy">{f.q}</dt>
            <dd className="font-plex text-base leading-relaxed text-navy/85 mt-1.5">{f.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
