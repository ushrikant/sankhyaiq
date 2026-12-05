"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { sections } from "@/lib/sections";
import SearchBox from "@/components/SearchBox";

// Two tier header from the Juice layout: wordmark, search and newsletter on top,
// the section index on a hairline below. Collapses to a menu on phones.
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const path = usePathname() ?? "/";
  const links = [
    ...sections.map((s) => ({ href: `/${s.slug}`, label: s.label })),
    { href: "/dashboards", label: "Dashboards" },
  ];
  const isActive = (href: string) => path === href || path.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b border-hair lg:border-b-0 bg-paper/95 backdrop-blur supports-[backdrop-filter]:bg-paper/85">
      <div className="wrap">
        <div className="flex items-center justify-between gap-6 h-[68px]">
          <div className="flex items-center gap-8 min-w-0">
            <Link href="/" className="flex items-center gap-2.5 shrink-0" aria-label="SankhyaIQ home">
              <Image src="/logo/sankhyaiq-logo.png" alt="" width={34} height={34} className="rounded-full" priority />
              <span className="font-plex text-[18px] font-semibold tracking-[-0.01em] text-navy">SankhyaIQ</span>
            </Link>
            <div className="hidden lg:block">
              <SearchBox />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/about"
              className="hidden lg:inline nav-u font-plex text-sm text-muted hover:text-navy transition-colors"
            >
              About
            </Link>
            <Link
              href="/newsletter"
              className="hidden sm:inline-flex ml-3 rounded-[10px] bg-surface px-4 py-2.5 font-plex text-[15px] text-navy hover:bg-sage hover:text-paper transition-colors"
            >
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
      </div>

      <nav aria-label="Sections" className="hidden lg:block border-t border-b border-hair">
        <div className="wrap">
          <ul className="flex items-center justify-between gap-4 h-11">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className={`nav-u font-plex text-[14px] whitespace-nowrap transition-colors ${
                    isActive(l.href) ? "text-navy" : "text-muted hover:text-navy"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {menuOpen && (
        <div className="lg:hidden border-b border-hair bg-paper">
          <div className="wrap py-4">
            <SearchBox onNavigate={() => setMenuOpen(false)} />
            <ul className="mt-3">
              {links.map((l) => (
                <li key={l.href} className="border-b border-hair">
                  <Link
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    className="block py-2.5 font-playfair text-[26px] leading-tight text-navy"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex gap-3">
              <Link href="/newsletter" onClick={() => setMenuOpen(false)} className="pill-btn flex-1">Newsletter</Link>
              <Link href="/about" onClick={() => setMenuOpen(false)} className="pill-btn flex-1">About</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
