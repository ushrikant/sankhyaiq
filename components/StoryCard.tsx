import Link from "next/link";
import JImage from "@/components/JImage";
import { getSectionBySlug } from "@/lib/sections";
import { storyHref, type Story } from "@/lib/stories";
import { storyImage } from "@/lib/images";

interface StoryCardProps {
  story: Story;
  col?: number;
  showExcerpt?: boolean;
  thumbHeight?: number;
  variant?: "default" | "compact";
  reveal?: boolean;
}

export function formatStoryDate(iso: string) {
  return new Date(iso)
    .toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric", timeZone: "Asia/Kolkata" })
    .toUpperCase();
}

// Panel shown only when a story has no illustration yet: its headline number on the section tint.
function NumberPanel({ story }: { story: Story }) {
  const accent = getSectionBySlug(story.section)?.accentColor || "#4f7a3a";
  return (
    <div className="absolute inset-0 flex items-end p-4" style={{ background: `color-mix(in srgb, ${accent} 10%, #f6f3e8)` }}>
      <p className="font-playfair text-[26px] leading-[1.05]" style={{ color: accent }}>{story.kicker}</p>
    </div>
  );
}

export function StoryFrame({ story, height = 196, priority = false, sizes }: { story: Story; height?: number; priority?: boolean; sizes?: string }) {
  const img = storyImage(story.slug);
  return (
    <JImage
      src={img?.src}
      alt={img?.alt ?? story.title}
      height={height}
      priority={priority}
      sizes={sizes}
      fallback={<NumberPanel story={story} />}
    />
  );
}

// Juice story card: illustration, serif headline, uppercase meta, optional excerpt, byline.
export default function StoryCard({ story, col = 0, showExcerpt = false, thumbHeight = 196, variant = "default", reveal = true }: StoryCardProps) {
  const section = getSectionBySlug(story.section);
  return (
    <Link href={storyHref(story)} className="j-card flex flex-col h-full" data-reveal={reveal ? "" : undefined} data-col={col}>
      <StoryFrame story={story} height={thumbHeight} />
      <h3 className="j-headline mt-[18px]">{story.title}</h3>
      <p className="j-meta mt-[14px]">
        {section?.label}
        {variant !== "compact" && <> &bull; {formatStoryDate(story.publishedAt)}</>}
      </p>
      {showExcerpt && <p className="j-excerpt mt-[14px] line-clamp-3">{story.excerpt}</p>}
      <p className="j-meta mt-3">
        By SankhyaIQ &bull; {story.readTime} min read{story.href ? <> &bull; Interactive</> : null}
      </p>
    </Link>
  );
}
