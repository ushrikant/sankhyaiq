import Link from "next/link";
import { dashboards, type Dashboard } from "@/lib/dashboards";
import { getSectionBySlug } from "@/lib/sections";
import { storyHref, type Story } from "@/lib/stories";
import { thumb } from "@/lib/thumbs";

// One card for stories and dashboards: the page's own first chart, the title and one line below.
export default function Card({ href, title, meta, pic, figure, text }: { href: string; title: string; meta: string; pic?: string; figure: string; text?: string }) {
  return (
    <Link href={href} prefetch={false} className="group flex flex-col h-full">
      <span className="block aspect-[8/5] overflow-hidden rounded-[4px] border border-hair bg-surface group-hover:border-cobalt transition-colors">
        {/* Small pictures made at the right size, so no image service is needed. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {pic ? <img src={pic} alt="" width={800} height={500} loading="lazy" decoding="async" className="block w-full h-full object-cover" /> : <span className="h-full flex items-end p-5 font-playfair text-[30px] leading-[33px] text-cobalt">{figure}</span>}
      </span>
      <h3 className="h-card mt-4 group-hover:text-cobalt transition-colors">{title}</h3>
      {text && <p className="font-plex text-base leading-6 text-muted mt-2 line-clamp-3">{text}</p>}
      <p className="t-meta mt-2">{meta}</p>
    </Link>
  );
}

export const StoryCard = ({ story, long }: { story: Story; long?: boolean }) => <Card href={storyHref(story)} title={story.title} pic={thumb(story.slug)} figure={story.kicker} text={long ? story.excerpt : undefined} meta={`${getSectionBySlug(story.section)?.label}, ${story.readTime} min read`} />;
export const DashboardCard = ({ d, long }: { d: Dashboard; long?: boolean }) => <Card href={`/dashboards/${d.slug}`} title={d.title} pic={thumb(`dashboard-${d.slug}`)} figure={d.kicker} text={long ? d.excerpt : undefined} meta={`${d.play ? "Interactive dashboard" : "Dashboard"}, ${getSectionBySlug(d.section)?.label}`} />;
export const Cards = ({ children, three }: { children: React.ReactNode; three?: boolean }) => <div className={`grid sm:grid-cols-2 gap-x-7 gap-y-10 ${three ? "lg:grid-cols-3" : "lg:grid-cols-3 xl:grid-cols-4"}`}>{children}</div>;
export const playable = dashboards.filter((d) => d.play);
