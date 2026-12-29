import type { Metadata } from "next";
import { site } from "./site";
import shared from "./share-images.json";

// The one public address of the site. Canonical links, the sitemap and share links all use it.
export const SITE_URL = "https://www.sankhyaiq.in";
export const abs = (path = "/") => `${SITE_URL}${path === "/" ? "" : path}`;

// Share pictures are made by scripts/share.js. A page without one uses the site default.
export function shareImage(key: string) {
  return `/images/share/${shared.includes(key) ? key : "default"}.jpg`;
}

export function pageMeta(o: { title: string; description: string; path: string; image: string; type?: "website" | "article"; published?: string; modified?: string }): Metadata {
  const image = { url: shareImage(o.image), width: 1200, height: 630, alt: o.title };
  return {
    title: o.title,
    description: o.description,
    alternates: { canonical: o.path },
    openGraph: {
      title: o.title,
      description: o.description,
      url: o.path,
      siteName: "SankhyaIQ",
      locale: "en_IN",
      images: [image],
      ...(o.type === "article" ? { type: "article" as const, publishedTime: o.published, modifiedTime: o.modified ?? o.published } : { type: "website" as const }),
    },
    twitter: { card: "summary_large_image", title: o.title, description: o.description, images: [image.url] },
  };
}

const ORG = { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "SankhyaIQ", url: SITE_URL, logo: { "@type": "ImageObject", url: abs("/images/share/logo.png") }, sameAs: Object.values(site.social).filter(Boolean) };

export const ld = {
  // The owner is named only where the page shows the name too.
  about: () => ({ "@context": "https://schema.org", "@type": "AboutPage", name: "About SankhyaIQ", url: abs("/about"), inLanguage: "en-IN", mainEntity: { ...ORG, founder: { "@type": "Person", name: site.owner.name } } }),
  site: () => ({ "@context": "https://schema.org", "@graph": [ORG, { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: "SankhyaIQ", description: "Data stories, dashboards and calculators about India and the world.", inLanguage: "en-IN", publisher: { "@id": `${SITE_URL}/#organization` } }] }),
  crumbs: (items: [string, string][]) => ({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })) }),
  article: (o: { title: string; description: string; path: string; image: string; published: string; section?: string; sources: { name: string; url: string }[] }) => ({ "@context": "https://schema.org", "@type": "Article", headline: o.title, description: o.description, image: abs(shareImage(o.image)), datePublished: o.published, dateModified: o.published, articleSection: o.section, inLanguage: "en-IN", isAccessibleForFree: true, mainEntityOfPage: abs(o.path), author: site.author ? { "@type": "Person", name: site.author } : ORG, publisher: ORG, citation: o.sources.map((s) => ({ "@type": "CreativeWork", name: s.name, url: s.url })) }),
  faq: (faqs: { q: string; a: string }[]) => ({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }),
  dashboard: (o: { title: string; description: string; path: string; image: string; updated: string; sources: { name: string; url: string }[] }) => ({ "@context": "https://schema.org", "@type": "WebPage", name: o.title, description: o.description, url: abs(o.path), primaryImageOfPage: abs(shareImage(o.image)), dateModified: o.updated, inLanguage: "en-IN", isPartOf: { "@id": `${SITE_URL}/#website` }, publisher: ORG, citation: o.sources.map((s) => ({ "@type": "CreativeWork", name: s.name, url: s.url })) }),
  list: (o: { title: string; description: string; path: string; items: { name: string; path: string }[] }) => ({ "@context": "https://schema.org", "@type": "CollectionPage", name: o.title, description: o.description, url: abs(o.path), inLanguage: "en-IN", mainEntity: { "@type": "ItemList", itemListElement: o.items.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name, url: abs(x.path) })) } }),
};
