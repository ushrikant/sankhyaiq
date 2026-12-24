import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// Open to search engines and to the crawlers that AI assistants use to find and cite pages.
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/" }], sitemap: `${SITE_URL}/sitemap.xml`, host: SITE_URL };
}
