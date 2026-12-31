import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHead from "@/components/PageHead";
import type { Poster } from "@/components/PosterGallery";
import { SETS } from "@/components/infographics";
import posterData from "@/lib/posters.json";
import { sections } from "@/lib/sections";

export const metadata = pageMeta({ title: "Posters and infographics about India and the world | SankhyaIQ", description: "Free data posters and infographics on India, animals, money, maps, space and more, each with its source.", path: "/gallery", image: "default" });

export default function GalleryPage() {
  return (
    <>
      <Navbar />
      <PageHead title="Posters and infographics" text="One idea in each picture, with its source. Open any one to see it full size or save it." />
      <main className="wrap grid gap-14">
        {sections.map((s) => {
          const posters = (posterData as Record<string, Poster[]>)[s.slug] ?? [];
          return (
            <section key={s.slug} aria-labelledby={`g-${s.slug}`}>
              <div className="flex items-baseline justify-between gap-6 mb-5"><h2 id={`g-${s.slug}`} className="h-part">{s.label}</h2><Link href={`/gallery/${s.slug}`} prefetch={false} className="t-link shrink-0">See all {posters.length + (SETS[s.slug]?.plates.length ?? 0)}</Link></div>
              <ul className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-7">
                {posters.slice(0, 4).map((p) => (
                  <li key={p.slug}><Link href={`/gallery/${s.slug}#poster-${p.slug}`} prefetch={false} className="block rounded-[4px] overflow-hidden border border-hair hover:border-cobalt">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/images/posters/${s.slug}/${p.slug}-thumb.webp`} alt={p.title} width={480} height={600} loading="lazy" decoding="async" className="block w-full h-auto" />
                  </Link></li>
                ))}
              </ul>
            </section>
          );
        })}
      </main>
      <Footer />
    </>
  );
}
