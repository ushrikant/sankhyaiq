import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StoryCard from "@/components/StoryCard";
import JImage from "@/components/JImage";
import { storyImage } from "@/lib/images";
import DataSources from "@/components/DataSources";
import ShareButtons from "@/components/ShareButtons";
import NewsletterStrip from "@/components/NewsletterStrip";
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
  const illo = storyImage(story.slug);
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

      <header>
        <div className="max-w-[1000px] mx-auto px-5 sm:px-7 pt-12 sm:pt-[58px] text-center">
          <Link href={`/${section.slug}`} className="j-meta hover:text-navy">
            {section.label}
          </Link>
          <div className="overflow-hidden pb-1.5 mt-5">
            <h1 className="anim-rise font-playfair text-[44px] leading-[48px] sm:text-[64px] sm:leading-[66px] lg:text-[76px] lg:leading-[78px] tracking-[-1.5px] text-navy text-balance">{story.title}</h1>
          </div>
          <p className="anim-fade j-excerpt !text-lg !leading-7 mt-6 max-w-2xl mx-auto">{story.excerpt}</p>
          <p className="j-meta mt-[26px]">
            By {site.author || "SankhyaIQ"} &bull; {story.readTime} min read &bull; {publishedDate}
          </p>
        </div>
        {illo && (
          <div className="px-5 sm:px-7 mt-10">
            <div className="anim-wipe max-w-[780px] mx-auto">
              <JImage src={illo.src} alt={illo.alt} height={440} ground="#bfae94" priority sizes="(min-width: 840px) 780px, 100vw" />
            </div>
          </div>
        )}
        <div className="hairline hairline-center mt-12" data-draw />
      </header>

      <main className="max-w-3xl mx-auto px-5 sm:px-6 py-12">
        <article>
          {seo && <ShortAnswer text={seo.answer} />}
          <Body />
          {seo && <StoryFaq faqs={seo.faqs} />}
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
            <h2 className="!font-plex j-section-title !tracking-normal mb-[34px]">More Stories</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-[54px]">
              {moreStories.map((s, i) => (
                <StoryCard key={s.slug} story={s} col={i % 3} showExcerpt />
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
