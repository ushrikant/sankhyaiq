"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { sections } from "@/lib/sections";
import SearchBox from "@/components/SearchBox";

// Juice header: text wordmark and search pill on the left, section links and the Newsletter pill on the right,
// 76px tall with a hairline that draws on load. Wide screens get it on one row as in Juice; mid widths
// move the section links to a second row; phones get a menu.
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const path = usePathname() ?? "/";
  const links = [
    ...sections.map((s) => ({ href: `/${s.slug}`, label: s.label })),
    { href: "/dashboards", label: "Dashboards" },
  ];
  const isActive = (href: string) => path === href || path.startsWith(`${href}/`);

  const navLinks = (cls: string) => (
    <ul className={`flex items-center ${cls}`}>
      {links.map((l) => (
        <li key={l.href}>
          <Link
            href={l.href}
            aria-current={isActive(l.href) ? "page" : undefined}
            className={`nav-u font-plex text-sm leading-5 whitespace-nowrap py-1 transition-colors ${
              isActive(l.href) ? "text-navy" : "text-muted hover:text-navy"
            }`}
          >
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <header>
      <div className="j-header relative h-[76px] px-5 sm:px-7 flex items-center justify-between bg-paper">
        <div className="flex items-center gap-8 shrink-0">
          <Link href="/" className="font-plex text-[18px] leading-6 font-semibold tracking-[-0.01em] text-navy">
            SankhyaIQ
          </Link>
          <div className="hidden lg:block">
            <SearchBox />
          </div>
        </div>

        <div className="flex items-center gap-7 min-w-0">
          <nav aria-label="Sections" className="hidden 2xl:block">
            {navLinks("gap-[18px]")}
          </nav>
          <Link href="/about" className="hidden lg:inline 2xl:hidden nav-u font-plex text-sm text-muted hover:text-navy">
            About
          </Link>
          <Link href="/newsletter" className="hidden sm:inline-flex j-pill-btn">
            Newsletter
          </Link>
          <button
            className="lg:hidden p-2 -mr-2 rounded-md text-navy hover:bg-surface"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeWidth={1.5} d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mid widths: section links on their own row */}
      <nav aria-label="Sections" className="hidden lg:block 2xl:hidden border-b border-hair">
        <div className="wrap h-12 flex items-center">{navLinks("w-full justify-between gap-4")}</div>
      </nav>

      {menuOpen && (
        <div className="lg:hidden border-b border-hair bg-paper">
          <div className="px-5 sm:px-7 py-4">
            <SearchBox onNavigate={() => setMenuOpen(false)} />
            <ul className="mt-3">
              {links.map((l) => (
                <li key={l.href} className="border-b border-hair">
                  <Link
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    className="block py-2 font-playfair text-[30px] leading-[38px] tracking-[-0.5px] text-navy"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex gap-3">
              <Link href="/newsletter" onClick={() => setMenuOpen(false)} className="j-pill-btn flex-1">Newsletter</Link>
              <Link href="/about" onClick={() => setMenuOpen(false)} className="j-pill-btn flex-1">About</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
