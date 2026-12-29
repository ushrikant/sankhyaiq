import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHead from "@/components/PageHead";
import SectionInfographics from "@/components/infographics";
import PosterGallery, { type Poster } from "@/components/PosterGallery";
import posterData from "@/lib/posters.json";
import { getSectionBySlug, sections } from "@/lib/sections";
import { pageMeta } from "@/lib/seo";

type Props = { params: { section: string } };
export const dynamicParams = false;
export const generateStaticParams = () => sections.map((s) => ({ section: s.slug }));

export function generateMetadata({ params }: Props) {
  const s = getSectionBySlug(params.section);
  return s ? pageMeta({ title: `${s.label}: posters and infographics | SankhyaIQ`, description: `Free posters and ten infographics on ${s.label}, each with its source.`, path: `/gallery/${s.slug}`, image: `section-${s.slug}` }) : {};
}

export default function GallerySection({ params }: Props) {
  const s = getSectionBySlug(params.section);
  if (!s) notFound();
  const posters = (posterData as Record<string, Poster[]>)[s.slug] ?? [];
  return (
    <>
      <Navbar />
      <PageHead title={`${s.label} in pictures`} over={<><Link href="/gallery" className="text-cobalt hover:underline underline-offset-4">Gallery</Link>, <Link href={`/${s.slug}`} className="text-cobalt hover:underline underline-offset-4">stories on {s.label}</Link></>} />
      <main className="wrap grid gap-16">
        {posters.length > 0 && <PosterGallery section={s.slug} posters={posters} />}
        <SectionInfographics slug={s.slug} />
      </main>
      <Footer />
    </>
  );
}
