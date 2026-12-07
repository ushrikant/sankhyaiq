"use client";

import { useState } from "react";
import StoryCard from "@/components/StoryCard";
import type { Story } from "@/lib/stories";

// Juice "Latest Stories" grid: five columns, two rows to start, a serif Load More pill for the rest.
// Excerpts show on the first and fourth card of each row, as in the Juice layout.
export default function LatestStories({ stories, initial = 10, step = 5 }: { stories: Story[]; initial?: number; step?: number }) {
  const [shown, setShown] = useState(initial);
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-x-7 gap-y-[54px]">
        {stories.slice(0, shown).map((story, i) => (
          <StoryCard
            key={story.slug}
            story={story}
            col={i % 5}
            showExcerpt={i % 5 === 0 || i % 5 === 3}
            reveal={i < initial}
          />
        ))}
      </div>
      {shown < stories.length && (
        <div className="mt-14 flex justify-center">
          <button
            type="button"
            onClick={() => setShown((n) => Math.min(stories.length, n + step))}
            className="font-playfair text-[34px] leading-[39px] text-navy rounded-full border border-pill px-9 py-4 hover:bg-hover transition-colors"
          >
            Load More
          </button>
        </div>
      )}
    </>
  );
}
