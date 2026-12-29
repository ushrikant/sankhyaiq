"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { sections } from "@/lib/sections";
import SearchBox from "@/components/SearchBox";
import Logo from "@/components/Logo";

const LINKS = [["/dashboards", "Dashboards"], ["/gallery", "Gallery"], ["/about", "About"]] as const;

// One row: the mark, a Topics list, three links and the search box. Phones get the same in a menu.
export default function Navbar() {
  const [menu, setMenu] = useState(false), [topics, setTopics] = useState(false);
  const box = useRef<HTMLLIElement>(null);
  const path = usePathname() ?? "/";
  const here = (href: string) => (path === href || path.startsWith(`${href}/`) ? ("page" as const) : undefined);
  const link = "font-plex text-base leading-6 text-navy hover:text-cobalt aria-[current=page]:text-cobalt transition-colors";

  useEffect(() => { setMenu(false); setTopics(false); }, [path]);
  useEffect(() => {
    if (!topics) return;
    const away = (e: Event) => { if (e instanceof KeyboardEvent ? e.key === "Escape" : !box.current?.contains(e.target as Node)) setTopics(false); };
    document.addEventListener("mousedown", away);
    document.addEventListener("keydown", away);
    return () => { document.removeEventListener("mousedown", away); document.removeEventListener("keydown", away); };
  }, [topics]);

  return (
    <header className="border-b border-hair bg-white relative z-40">
      <div className="wrap h-16 flex items-center justify-between gap-8">
        <Link href="/" className="relative shrink-0"><Logo silent height={46} className="-translate-y-0.5" /><span className="sr-only">SankhyaIQ</span></Link>
        <nav aria-label="Main" className="hidden lg:flex items-center gap-8">
          <ul className="flex items-center gap-8">
            <li ref={box} className="relative">
              <button type="button" aria-expanded={topics} onClick={() => setTopics(!topics)} className={`${link} inline-flex items-center gap-1.5`}>
                Topics<svg viewBox="0 0 12 12" className={`w-3 h-3 transition-transform ${topics ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth={2} aria-hidden><path d="M2 4l4 4 4-4" /></svg>
              </button>
              {topics && (
                <ul className="absolute right-0 top-full mt-4 w-[640px] grid grid-cols-2 bg-white border border-hair rounded-[4px] shadow-[0_8px_24px_rgba(18,38,63,0.12)] p-2">
                  {sections.map((s) => (
                    <li key={s.slug}><Link href={`/${s.slug}`} className="block rounded-[4px] px-4 py-3 hover:bg-surface"><span className="block font-plex text-base font-semibold text-navy">{s.label}</span><span className="t-meta">{s.descriptor}</span></Link></li>
                  ))}
                </ul>
              )}
            </li>
            {LINKS.map(([href, label]) => <li key={href}><Link href={href} aria-current={here(href)} className={link}>{label}</Link></li>)}
          </ul>
          <SearchBox />
        </nav>
        <button type="button" className="lg:hidden p-2 -mr-2 text-navy" onClick={() => setMenu(!menu)} aria-label="Menu" aria-expanded={menu}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" viewBox="0 0 24 24" aria-hidden><path d={menu ? "M6 18L18 6M6 6l12 12" : "M4 7h16M4 12h16M4 17h16"} /></svg>
        </button>
      </div>
      {menu && (
        <div className="lg:hidden border-t border-hair px-5 sm:px-7 py-5">
          <SearchBox onNavigate={() => setMenu(false)} />
          <ul className="mt-4">
            {[...LINKS, ...sections.map((s) => [`/${s.slug}`, s.label] as const)].map(([href, label]) => (
              <li key={href} className="border-b border-hair"><Link href={href} className="block py-3 font-plex text-lg text-navy">{label}</Link></li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
