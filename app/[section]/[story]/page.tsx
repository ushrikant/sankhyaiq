import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Cards, StoryCard } from "@/components/Card";
import DataSources from "@/components/DataSources";
import ShareButtons from "@/components/ShareButtons";
import { getSectionBySlug } from "@/lib/sections";
import { getArticleStories, getStoryBySlug, getStoriesBySection, stories } from "@/lib/stories";
import { site } from "@/lib/site";
import { storySeo } from "@/lib/story-seo";
import { ld, pageMeta } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { ShortAnswer, StoryFaq } from "@/components/StoryAnswer";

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
  const seo = storySeo[story.slug];
  return pageMeta({
    title: `${seo?.title ?? story.title} | SankhyaIQ`,
    description: seo?.description ?? story.excerpt,
    path: `/${story.section}/${story.slug}`,
    image: story.slug,
    type: "article",
    published: story.publishedAt,
  });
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

  const seo = storySeo[story.slug];
  const path = `/${story.section}/${story.slug}`;
  const publishedDate = new Date(story.publishedAt).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const storyUrl = `https://www.sankhyaiq.in/${params.section}/${params.story}`;

  return (
    <>
      <JsonLd
        data={[
          ld.article({ title: story.title, description: seo?.description ?? story.excerpt, path, image: story.slug, published: story.publishedAt, section: section.label, sources: story.sources }),
          ld.crumbs([["Home", "/"], [section.label, `/${section.slug}`], [story.title, path]]),
          ...(seo ? [ld.faq(seo.faqs)] : []),
        ]}
      />
      <Navbar />

      <header className="max-w-3xl mx-auto px-5 sm:px-6 pt-10 sm:pt-14">
        <Link href={`/${section.slug}`} className="t-link">{section.label}</Link>
        <h1 className="h-page mt-3">{story.title}</h1>
        <p className="t-lead mt-4">{story.excerpt}</p>
        <p className="font-plex text-base leading-6 text-muted mt-4 pb-6 border-b border-hair">By <Link href="/about" className="text-navy underline decoration-pill underline-offset-4 hover:text-cobalt">{site.author || "SankhyaIQ"}</Link>, {publishedDate}. {story.readTime} min read</p>
      </header>

      <main className="max-w-3xl mx-auto px-5 sm:px-6 py-8">
        <article>
          {seo && <ShortAnswer text={seo.answer} />}
          <Body />
          {seo && <StoryFaq faqs={seo.faqs} />}
        </article>

        <ShareButtons title={story.title} url={storyUrl} />

        <DataSources sources={story.sources} />

        <p className="mt-8 t-meta">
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
        <section className="wrap mt-8 pt-10 border-t border-hair">
          <h2 className="h-part mb-6">More in {section.label}</h2>
          <Cards three>{moreStories.map((x) => <StoryCard key={x.slug} story={x} />)}</Cards>
        </section>
      )}

      <Footer />
    </>
  );
}
