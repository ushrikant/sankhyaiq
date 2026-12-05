import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StoryCard from "@/components/StoryCard";
import DataSources from "@/components/DataSources";
import ShareButtons from "@/components/ShareButtons";
import NewsletterStrip from "@/components/NewsletterStrip";
import { getSectionBySlug } from "@/lib/sections";
import { getArticleStories, getStoryBySlug, getStoriesBySection, stories } from "@/lib/stories";
import { site } from "@/lib/site";

interface Props {
  params: { section: string; story: string };
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return getArticleStories().map((s) => ({ section: s.section, story: s.slug }));
}

export async function generateMetadata({ params }: Props) {
  const story = getStoryBySlug(params.section, params.story);
  if (!story) return {};
  return {
    title: `${story.title} | SankhyaIQ`,
    description: story.excerpt,
    openGraph: { title: story.title, description: story.excerpt, type: "article" },
  };
}

export default async function StoryPage({ params }: Props) {
  const section = getSectionBySlug(params.section);
  if (!section) notFound();

  const story = getStoryBySlug(params.section, params.story);
  if (!story || story.href) notFound();

  const { default: Body } = await import(`@/content/${params.section}/${params.story}.mdx`);

  const relatedStories = getStoriesBySection(params.section)
    .filter((s) => s.slug !== params.story)
    .slice(0, 3);
  const otherSectionStories =
    relatedStories.length < 3
      ? stories.filter((s) => s.section !== params.section && s.featured).slice(0, 3 - relatedStories.length)
      : [];
  const moreStories = [...relatedStories, ...otherSectionStories].slice(0, 3);

  const publishedDate = new Date(story.publishedAt).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const storyUrl = `https://www.sankhyaiq.in/${params.section}/${params.story}`;

  return (
    <>
      <Navbar />

      <header>
        <div className="max-w-4xl mx-auto px-5 sm:px-6 pt-14 pb-10 text-center">
          <Link href={`/${section.slug}`} className="eyebrow inline-flex items-center gap-2 hover:text-navy">
            <span className="w-2 h-2 rounded-full" style={{ background: section.accentColor }} aria-hidden />
            {section.label}
          </Link>
          <h1 className="anim-rise mt-5 font-playfair text-[42px] sm:text-[56px] lg:text-[68px] text-navy leading-[1.02] tracking-[-0.03em] text-balance">{story.title}</h1>
          <p className="font-plex text-lg text-muted leading-relaxed mt-6 max-w-2xl mx-auto">{story.excerpt}</p>
          <p className="eyebrow mt-6">
            By {site.author || "SankhyaIQ"} &bull; {story.readTime} min read &bull; {publishedDate}
          </p>
        </div>
        <div className="hairline" />
      </header>

      <main className="max-w-3xl mx-auto px-5 sm:px-6 py-12">
        <article>
          <Body />
        </article>

        <ShareButtons title={story.title} url={storyUrl} />

        <DataSources sources={story.sources} />

        <p className="mt-8 font-plex text-xs text-muted leading-relaxed">
          {site.contactEmail ? (
            <>
              Spotted an error? Write to{" "}
              <a href={`mailto:${site.contactEmail}`} className="underline underline-offset-2 hover:text-navy">
                {site.contactEmail}
              </a>
              .{" "}
            </>
          ) : null}
          Figures were checked against the sources above on {publishedDate}. Any correction is noted at the end of the story.
        </p>
      </main>

      {moreStories.length > 0 && (
        <section className="pt-14">
          <div className="hairline" />
          <div className="wrap pt-14">
            <h2 className="!font-plex text-base !tracking-normal text-navy mb-8">More stories</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-14">
              {moreStories.map((s) => (
                <StoryCard key={s.slug} story={s} />
              ))}
            </div>
          </div>
        </section>
      )}

      <NewsletterStrip />
      <Footer />
    </>
  );
}
