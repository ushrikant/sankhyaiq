import type { ReactNode } from "react";

// The top of every page except the home page.
export default function PageHead({ over, title, text, children }: { over?: ReactNode; title: string; text?: string; children?: ReactNode }) {
  return (
    <header className="wrap pt-10 sm:pt-14 pb-8">
      {over && <p className="font-plex text-base leading-6 text-muted mb-3">{over}</p>}
      <h1 className="h-page max-w-[24ch]">{title}</h1>
      {text && <p className="t-lead mt-4 max-w-[62ch]">{text}</p>}
      {children}
    </header>
  );
}
