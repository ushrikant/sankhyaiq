type Source = { name: string; url: string; description?: string };

// Bodies that publish the figures themselves. They come first in every list.
const FIRST = /(\.gov(\.in)?|\.nic\.in|\.gov\.[a-z]{2}|rbi\.org\.in|bseindices\.com|bseindia\.com|nseindia\.com|niftyindices\.com|npci\.org\.in|epfindia\.gov\.in|bank\.in|licindia\.in|worldbank\.org|imf\.org|un\.org|who\.int|unicef\.org|childmortality\.org|undp\.org|unesco\.org|ilo\.org|fao\.org|oecd\.org|nasa\.gov|esa\.int|isro\.gov\.in|iea\.org|iucnredlist\.org|europa\.eu|wii\.gov\.in)$/;
const official = (s: Source) => { try { return FIRST.test(new URL(s.url).hostname); } catch { return false; } };

export default function DataSources({ sources }: { sources: Source[] }) {
  const list = [...sources].sort((a, b) => +official(b) - +official(a));
  return (
    <aside className="mt-12 border-t border-hair pt-8" aria-labelledby="sources">
      <h2 id="sources" className="h-card mb-4">Sources</h2>
      <ul className="grid gap-4">
        {list.map((s) => (
          <li key={s.url + s.name}>
            <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-plex text-base leading-6 text-cobalt underline underline-offset-4 hover:text-navy">{s.name}</a>
            {official(s) && <span className="ml-2 font-plex text-[13px] leading-5 font-medium text-[#07583d] bg-[#d8efe6] rounded-[3px] px-1.5 py-0.5 whitespace-nowrap">Original publisher</span>}
            {s.description && <span className="t-meta block mt-0.5">{s.description}</span>}
          </li>
        ))}
      </ul>
    </aside>
  );
}
