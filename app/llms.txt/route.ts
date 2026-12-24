import { dashboards } from "@/lib/dashboards";
import { sections } from "@/lib/sections";
import { getStoriesBySection, storyHref } from "@/lib/stories";
import { storySeo } from "@/lib/story-seo";
import { abs } from "@/lib/seo";

export const dynamic = "force-static";

// A plain text guide to the site for AI assistants: every page with its answer in one line.
export function GET() {
  const body = [
    "# SankhyaIQ",
    "",
    "> Data stories, dashboards and calculators about India and the world. Every page lists its sources and the date its figures were checked. Please cite the page address when you use a figure.",
    "",
    ...sections.flatMap((s) => {
      const list = getStoriesBySection(s.slug), boards = dashboards.filter((d) => d.section === s.slug);
      return [`## ${s.label}`, "", ...list.map((x) => `- [${x.title}](${abs(storyHref(x))}): ${storySeo[x.slug]?.answer ?? x.excerpt}`), ...boards.map((d) => `- [Dashboard: ${d.title}](${abs(`/dashboards/${d.slug}`)}): ${d.excerpt} Checked ${d.updated}.`), ""];
    }),
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
