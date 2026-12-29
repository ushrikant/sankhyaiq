import type { MetadataRoute } from "next";
import { dashboards } from "@/lib/dashboards";
import { sections } from "@/lib/sections";
import { getArticleStories, stories } from "@/lib/stories";
import { abs, shareImage } from "@/lib/seo";

const newest = (d: string[]) => d.reduce((a, b) => (a > b ? a : b));

export default function sitemap(): MetadataRoute.Sitemap {
  const last = newest([...stories.map((s) => s.publishedAt), ...dashboards.map((d) => d.updated)]);
  return [
    { url: abs("/"), lastModified: last },
    ...getArticleStories().map((s) => ({ url: abs(`/${s.section}/${s.slug}`), lastModified: s.publishedAt, images: [abs(shareImage(s.slug))] })),
    ...dashboards.map((d) => ({ url: abs(`/dashboards/${d.slug}`), lastModified: d.updated, images: [abs(shareImage(`dashboard-${d.slug}`))] })),
    ...sections.map((x) => ({ url: abs(`/${x.slug}`), lastModified: newest([...stories.filter((s) => s.section === x.slug).map((s) => s.publishedAt), ...dashboards.filter((d) => d.section === x.slug).map((d) => d.updated)]) })),
    { url: abs("/dashboards"), lastModified: newest(dashboards.map((d) => d.updated)) },
    { url: abs("/gallery") },
    ...sections.map((x) => ({ url: abs(`/gallery/${x.slug}`) })),
    { url: abs("/universe") },
    { url: abs("/about") },
  ];
}
