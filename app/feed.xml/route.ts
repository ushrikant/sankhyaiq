import { getArticleStories } from "@/lib/stories";
import { abs } from "@/lib/seo";

export const dynamic = "force-static";
const x = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function GET() {
  const items = [...getArticleStories()].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1)).map((s) => { const u = abs(`/${s.section}/${s.slug}`); return `<item><title>${x(s.title)}</title><link>${u}</link><guid>${u}</guid><pubDate>${new Date(s.publishedAt).toUTCString()}</pubDate><description>${x(s.excerpt)}</description></item>`; });
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>SankhyaIQ</title><link>${abs()}</link><atom:link href="${abs("/feed.xml")}" rel="self" type="application/rss+xml"/><description>Data stories from India and the world</description><language>en-in</language>${items.join("")}</channel></rss>`, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
