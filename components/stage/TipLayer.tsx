"use client";

import { useRef, useState, type FocusEvent, type PointerEvent, type ReactNode } from "react";

// Any mark inside that carries data-tip="Value|line two|line three" shows it on hover, tap or focus.
export default function TipLayer({ children, className = "" }: { children: ReactNode; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [tip, setTip] = useState<{ x: number; y: number; w: number; lines: string[] } | null>(null);

  function show(target: EventTarget, px?: number, py?: number) {
    const el = (target as Element).closest?.("[data-tip]");
    const host = box.current;
    if (!el || !host) return setTip(null);
    const h = host.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    setTip({ x: (px ?? r.left + r.width / 2) - h.left, y: (py ?? r.top) - h.top, w: h.width, lines: (el.getAttribute("data-tip") ?? "").split("|") });
  }

  const left = tip ? Math.max(92, Math.min(tip.w - 92, tip.x)) : 0;
  return (
    <div
      ref={box}
      className={`relative ${className}`}
      onPointerMove={(e: PointerEvent) => show(e.target, e.clientX, e.clientY)}
      onPointerDown={(e: PointerEvent) => show(e.target, e.clientX, e.clientY)}
      onPointerLeave={(e: PointerEvent) => e.pointerType === "mouse" && setTip(null)}
      onFocus={(e: FocusEvent) => show(e.target)}
      onBlur={() => setTip(null)}
    >
      {children}
      {tip && (
        <div
          role="status"
          className="absolute z-20 pointer-events-none w-max max-w-[184px] rounded-[4px] border border-hair bg-white px-3 py-2 text-navy shadow-[0_4px_16px_rgba(18,38,63,0.16)]"
          style={{ left, top: tip.y < 90 ? tip.y + 22 : tip.y - 14, transform: tip.y < 90 ? "translateX(-50%)" : "translate(-50%, -100%)" }}
        >
          <p className="font-playfair text-[22px] leading-[24px]">{tip.lines[0]}</p>
          {tip.lines.slice(1).map((l, i) => (
            <p key={i} className="font-plex text-[13px] leading-[18px]">{l}</p>
          ))}
        </div>
      )}
    </div>
  );
}
