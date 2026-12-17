"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type Poster = { slug: string; title: string; deck: string; source: string };

const src = (section: string, slug: string, thumb = false) =>
  `/images/posters/${section}/${slug}${thumb ? "-thumb" : ""}.webp`;

// A wall of posters. Thumbnails load as they scroll into view; a click opens the full size one.
export default function PosterGallery({
  section, accent, label, posters,
}: {
  section: string; accent: string; label: string; posters: Poster[];
}) {
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const n = posters.length;

  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + n) % n)), [n]);
  const isOpen = open !== null;

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "Tab") {
        // keep keyboard focus inside the viewer
        const f = dialogRef.current?.querySelectorAll<HTMLElement>("button, a[href]");
        if (!f || f.length === 0) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
      openerRef.current?.focus();
    };
  }, [isOpen, step]);

  // open straight onto a poster when the address ends in #poster-slug
  useEffect(() => {
    const i = posters.findIndex((p) => `#poster-${p.slug}` === window.location.hash);
    if (i >= 0) setOpen(i);
  }, [posters]);

  const current = open === null ? null : posters[open];
  const button =
    "rounded-full border border-white/40 px-4 py-2 font-plex text-sm text-white hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white transition-colors";

  return (
    <section id="posters" className="mb-[84px] scroll-mt-24" aria-labelledby="posters-heading">
      <div className="mb-8">
        <p className="eyebrow inline-flex items-center gap-2 mb-3">
          <span className="w-2 h-2 rounded-full" style={{ background: accent }} aria-hidden />
          {n} posters
        </p>
        <h2 id="posters-heading" className="font-playfair text-[40px] lg:text-[56px] text-navy leading-[1.02] tracking-[-0.025em]">
          {label}, in pictures
        </h2>
        <p className="font-plex text-base lg:text-lg text-muted max-w-2xl mt-3 leading-relaxed">
          One idea per poster, each drawn a different way. Open any one to see it full size or save it.
        </p>
      </div>

      <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 lg:gap-5">
        {posters.map((p, i) => (
          <li key={p.slug}>
            <button
              type="button"
              onClick={(e) => { openerRef.current = e.currentTarget; setOpen(i); }}
              className="group block w-full overflow-hidden rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt transition-all duration-200"
              aria-label={`Open poster: ${p.title}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src(section, p.slug, true)}
                alt={p.title}
                width={480}
                height={600}
                loading="lazy"
                decoding="async"
                className="block w-full h-auto"
              />
            </button>
          </li>
        ))}
      </ul>

      {current && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          className="fixed inset-0 z-[100] flex flex-col bg-black/90 p-3 sm:p-5"
          onClick={() => setOpen(null)}
        >
          <div className="flex flex-wrap items-center justify-between gap-2" onClick={(e) => e.stopPropagation()}>
            <p className="font-plex text-sm text-white/80">{(open as number) + 1} of {n}</p>
            <div className="flex gap-2">
              <button type="button" className={button} onClick={() => step(-1)} aria-label="Previous poster">&larr;</button>
              <button type="button" className={button} onClick={() => step(1)} aria-label="Next poster">&rarr;</button>
              <a className={button} href={src(section, current.slug)} download={`sankhyaiq-${current.slug}.webp`}>Save</a>
              <button ref={closeRef} type="button" className={button} onClick={() => setOpen(null)}>Close</button>
            </div>
          </div>
          <div className="min-h-0 flex-1 flex items-center justify-center pt-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={current.slug}
              src={src(section, current.slug)}
              alt={`${current.title}. ${current.deck} Source: ${current.source}`}
              width={1440}
              height={1800}
              className="max-h-full max-w-full h-auto w-auto rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
    </section>
  );
}
