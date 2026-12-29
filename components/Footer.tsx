import Link from "next/link";
import Logo, { FEATHERS_ON_NAVY } from "@/components/Logo";
import { sections } from "@/lib/sections";
import { site } from "@/lib/site";

const ICONS = {
  instagram: (<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>),
  linkedin: (<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>),
  x: (<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.259 5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>),
};

export default function Footer() {
  const socials = ([["LinkedIn", site.social.linkedin, ICONS.linkedin], ["X", site.social.x, ICONS.x], ["Instagram", site.social.instagram, ICONS.instagram]] as const).filter((s) => s[1]);
  const link = "font-plex text-base leading-6 text-white/80 hover:text-white";
  const more: [string, string][] = [["/dashboards", "Dashboards"], ["/gallery", "Posters and infographics"], ["/universe", "Big Bang to today"], ["/about", "About and method"], ["/about#privacy", "Privacy"]];
  return (
    <footer className="mt-20 bg-navy text-white">
      <div className="wrap py-12 grid gap-10 lg:grid-cols-[1.4fr_1.4fr_1fr]">
        <div>
          <Link href="/" className="relative inline-block"><Logo silent height={56} ink="#ffffff" feathers={FEATHERS_ON_NAVY} /><span className="sr-only">SankhyaIQ</span></Link>
          <p className="font-plex text-base leading-6 text-white/80 mt-4 max-w-[34ch]">India in charts, with the source under every number.</p>
          {site.contactEmail && <a href={`mailto:${site.contactEmail}`} className={`${link} block mt-4 underline underline-offset-4`}>{site.contactEmail}</a>}
          {socials.length > 0 && <div className="flex gap-4 mt-5">{socials.map(([label, href, icon]) => <a key={label} href={href} aria-label={label} target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white">{icon}</a>)}</div>}
        </div>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-2 content-start">{sections.map((s) => <li key={s.slug}><Link href={`/${s.slug}`} prefetch={false} className={link}>{s.label}</Link></li>)}</ul>
        <ul className="grid gap-y-2 content-start">{more.map(([href, label]) => <li key={href}><Link href={href} prefetch={false} className={link}>{label}</Link></li>)}</ul>
      </div>
      <div className="wrap border-t border-white/20 py-5 font-plex text-[13px] leading-[18px] text-white/70">&copy; {new Date().getFullYear()} SankhyaIQ</div>
    </footer>
  );
}
