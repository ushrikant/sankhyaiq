import Link from "next/link";
import { getSectionBySlug } from "@/lib/sections";
import { storyHref, type Story } from "@/lib/stories";

interface StoryCardProps {
  story: Story;
  variant?: "default" | "compact" | "lead";
  showExcerpt?: boolean;
}

// Paper thumbnail with the story's headline number set in the display serif, then an open
// headline and uppercase meta line. Follows the Juice card: no box, no shadow, just the thumb.
export function StoryThumb({ story, height = 196 }: { story: Story; height?: number }) {
  const section = getSectionBySlug(story.section);
  const accent = section?.accentColor || "#1565c0";
  return (
    <div className="thumb" style={{ height }}>
      <div className="thumb-inner absolute inset-0" style={{ background: `color-mix(in srgb, ${accent} 9%, #fffdf0)` }}>
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 200" preserveAspectRatio="none" aria-hidden>
          {[40, 80, 120, 160].map((y) => (
            <line key={y} x1="0" x2="400" y1={y} y2={y} stroke={accent} strokeOpacity="0.1" />
          ))}
        </svg>
        <div className="absolute inset-0 flex items-end p-4">
          <p className="font-playfair text-[26px] leading-[1.05]" style={{ color: accent }}>
            {story.kicker}
          </p>
        </div>
        {story.href && (
          <span className="absolute top-3 right-3 eyebrow !text-[10.5px] !text-paper px-2 py-0.5 rounded-full" style={{ background: accent }}>
            Interactive
          </span>
        )}
      </div>
    </div>
  );
}

export default function StoryCard({ story, variant = "default", showExcerpt = true }: StoryCardProps) {
  const section = getSectionBySlug(story.section);
  const date = new Date(story.publishedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  const thumbHeight = variant === "compact" ? 160 : 196;

  return (
    <Link href={storyHref(story)} className="card group flex flex-col h-full">
      <StoryThumb story={story} height={thumbHeight} />
      <h3 className="card-title mt-4">{story.title}</h3>
      <p className="eyebrow mt-3">
        {section?.label}
        {variant !== "compact" && <> &bull; {date}</>}
      </p>
      {showExcerpt && variant !== "compact" && (
        <p className="font-plex text-[15px] leading-6 text-muted mt-3 line-clamp-3">{story.excerpt}</p>
      )}
      <p className="eyebrow mt-3">By SankhyaIQ &bull; {story.readTime} min read</p>
    </Link>
  );
}
