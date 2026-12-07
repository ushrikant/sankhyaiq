"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Scroll motion from the Juice design:
// [data-reveal] cards wipe their thumbnail down when they enter the view, staggered by data-col.
// [data-draw] blocks get .is-drawn so their hairlines draw and category names fade in, staggered by data-i.
// .j-parallax frames move their image at a tenth of the scroll speed, at most 24px.
export default function Motion() {
  const path = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const reveal = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-revealed)"));
    const draw = Array.from(document.querySelectorAll<HTMLElement>("[data-draw]:not(.is-drawn)"));

    if (reduced || !("IntersectionObserver" in window)) {
      root.classList.remove("js-motion");
      return;
    }

    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          if (el.hasAttribute("data-reveal")) {
            const col = parseInt(el.dataset.col || "0", 10);
            window.setTimeout(() => el.classList.add("is-revealed"), col * 70);
          } else {
            const i = parseInt(el.dataset.i || "0", 10);
            window.setTimeout(() => el.classList.add("is-drawn"), i * 60);
          }
          obs.unobserve(el);
        });
      },
      { threshold: 0.12 }
    );
    reveal.forEach((el) => io.observe(el));
    draw.forEach((el) => io.observe(el));

    const thumbs = Array.from(document.querySelectorAll<HTMLElement>(".j-parallax"));
    let ticking = false;
    const update = () => {
      const vh = window.innerHeight || 800;
      thumbs.forEach((t) => {
        const r = t.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        const shift = Math.max(-24, Math.min(24, (r.top + r.height / 2 - vh / 2) * 0.1));
        t.style.setProperty("--parallax-y", `${shift.toFixed(1)}px`);
      });
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    if (thumbs.length) {
      window.addEventListener("scroll", onScroll, { passive: true });
      update();
    }

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [path]);

  return null;
}
