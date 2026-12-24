import type { ComponentProps } from "react";
import Panel from "@/components/stage/Panel";

// A chart inside a story. It breaks out of the reading column so the graphic gets room.
export default function StoryPanel({ headClass = "max-w-[32ch]", ...p }: ComponentProps<typeof Panel>) {
  return (
    <div className="not-prose relative left-1/2 -translate-x-1/2 w-[calc(100vw-40px)] max-w-[1040px] my-12">
      <Panel headClass={headClass} {...p} />
    </div>
  );
}
