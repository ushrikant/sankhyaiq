"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { stories, storyHref } from "@/lib/stories";
import { dashboards } from "@/lib/dashboards";
import { sections, getSectionBySlug } from "@/lib/sections";

type Hit = { href: string; title: string; kind: string };

const INDEX: (Hit & { text: string })[] = [
  ...stories.map((s) => ({
    href: storyHref(s),
    title: s.title,
    kind: getSectionBySlug(s.section)?.label ?? "Story",
    text: `${s.title} ${s.excerpt} ${s.kicker}`.toLowerCase(),
  })),
  ...dashboards.map((d) => ({
    href: `/dashboards/${d.slug}`,
    title: d.title,
    kind: "Dashboard",
    text: `${d.title} ${d.excerpt} ${d.kicker}`.toLowerCase(),
  })),
  ...sections.map((s) => ({
    href: `/${s.slug}`,
    title: s.label,
    kind: "Topic",
    text: `${s.label} ${s.descriptor}`.toLowerCase(),
  })),
];

// Search pill in the header. Matches every word typed against titles, excerpts and headline numbers.
export default function SearchBox({ onNavigate }: { onNavigate?: () => void }) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  const hits = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    return INDEX.filter((h) => words.every((w) => h.text.includes(w))).slice(0, 7);
  }, [q]);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  return (
    <div ref={box} className="relative w-full lg:w-[220px]">
      <label className="flex items-center gap-2 rounded-[4px] border border-pill px-3 py-2 text-muted">
        <svg viewBox="0 0 24 24" className="w-[15px] h-[15px] shrink-0" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" aria-hidden>
          <circle cx="11" cy="11" r="7" />
          <line x1="16.5" y1="16.5" x2="21" y2="21" />
        </svg>
        <input
          type="search"
          value={q}
          onChange={(e) => { setQ(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
          placeholder="Search"
          aria-label="Search stories, dashboards and sections"
          className="w-full bg-transparent font-plex text-base text-navy placeholder:text-muted outline-none"
        />
      </label>
      {open && q.trim() && (
        <div className="absolute left-0 right-0 lg:left-auto lg:w-[400px] top-full mt-2 z-50 rounded-[4px] border border-hair bg-white shadow-[0_8px_24px_rgba(18,38,63,0.12)] overflow-hidden">
          {hits.length ? (
            <ul>
              {hits.map((h) => (
                <li key={h.href} className="border-b border-hair last:border-b-0">
                  <Link
                    href={h.href}
                    onClick={() => { setOpen(false); setQ(""); onNavigate?.(); }}
                    className="block px-4 py-3 hover:bg-surface transition-colors"
                  >
                    <span className="t-meta block">{h.kind}</span>
                    <span className="block font-plex text-base leading-5 font-medium text-navy">{h.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-4 py-3 font-plex text-base text-muted">Nothing match that yet.</p>
          )}
        </div>
      )}
    </div>
  );
}
