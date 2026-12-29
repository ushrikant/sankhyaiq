import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { ld, pageMeta } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHead from "@/components/PageHead";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "About | SankhyaIQ",
  description: "Why SankhyaIQ exists and how we work with data.",
  path: "/about",
  image: "default",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={ld.about()} />
      <Navbar />

      <PageHead title="Why SankhyaIQ exists" text="Public data belongs to everyone. SankhyaIQ makes it easy to understand." />

      <main className="wrap"><div className="max-w-2xl">

        {/* Story */}
        <div className="prose max-w-none">
          <p className="font-plex text-lg text-navy leading-relaxed mb-6">
            How many tigers live in Madhya Pradesh. What share of India uses the internet. How far the rupee has moved against the dollar. These numbers are public, but most of them sit in PDFs, government portals and academic papers that few people read.
          </p>
          <p className="font-plex text-base text-muted leading-relaxed mb-6">
            SankhyaIQ turns them into charts, maps and dashboards. A good chart says in seconds what a paragraph struggles to say in 200 words. Every one names its source, so you can check the number yourself.
          </p>
          <p className="font-plex text-base text-muted leading-relaxed mb-10">
            Sankhya (संख्या) is the Sanskrit word for number. Add IQ and you have the aim of this site: numbers that help you think.
          </p>

          <hr className="border-hair my-10" />

          <h2 id="logo" className="h-part mb-6 scroll-mt-28">The logo</h2>
          <div className="mb-10 grid gap-6 sm:grid-cols-[176px_1fr] sm:gap-9 sm:items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo/peacock.svg" width={176} height={221} loading="lazy" alt="The SankhyaIQ peacock, shaped like the letter S" className="w-[176px] h-auto" />
            <div>
              <p className="font-plex text-base text-muted leading-relaxed mb-4">
                The S in SankhyaIQ is a peacock, India&apos;s national bird. When it opens its tail, a pattern appears. A good chart does the same with numbers.
              </p>
              <p className="font-plex text-base text-muted leading-relaxed">
                The bird is drawn only with circles and it is a small chart too. Its 142 scales stand for <Link href="/people-and-society/population-of-indian-states" className="underline underline-offset-2">India&apos;s 142 crore people</Link>, the government&apos;s projection for 2026. Its 8 feathers stand for the 8 topics on this site. At small sizes it keeps 4 feathers, one in each of the four colours of our charts.
              </p>
            </div>
          </div>

          <hr className="border-hair my-10" />

          <h2 className="h-part mb-5">Who runs it</h2>
          <p className="font-plex text-base text-muted leading-relaxed mb-10"><strong className="font-semibold text-navy">{site.owner.name}</strong> {site.owner.bio}</p>

          <hr className="border-hair my-10" />

          <h2 className="h-part mb-5">How we work with data</h2>

          <h3 className="font-playfair text-[24px] leading-[27px] text-navy mb-3">Sourcing</h3>
          <p className="font-plex text-base text-muted leading-relaxed mb-5">
            Every story is built on publicly available data. We do not fabricate or estimate numbers when primary sources exist. Where estimates are used, we say so clearly and cite the methodology.
          </p>

          <h3 className="font-playfair text-[24px] leading-[27px] text-navy mb-3">Verification</h3>
          <p className="font-plex text-base text-muted leading-relaxed mb-5">
            Before any chart goes live, we cross-check the numbers against at least two independent sources where possible. If sources disagree, we note the discrepancy rather than picking the number that makes a better story.
          </p>

          <h3 className="font-playfair text-[24px] leading-[27px] text-navy mb-3">Visualisation</h3>
          <p className="font-plex text-base text-muted leading-relaxed mb-10">
            Charts on SankhyaIQ are drawn directly from the data files that sit alongside each story, so every number on a chart can be traced to its source. The goal is always clarity, not complexity. A chart that needs a legend longer than itself has failed its purpose.
          </p>

          <hr className="border-hair my-10" />

          <h2 className="h-part mb-5">Data sources we rely on</h2>
          <ul className="space-y-3 mb-10">
            {[
              "Census of India and ORGI (Office of the Registrar General)",
              "MOSPI (Ministry of Statistics and Programme Implementation)",
              "RBI Data Warehouse (banking, inflation, currency data)",
              "MoEFCC and Wildlife Institute of India (environment and wildlife)",
              "Ministry of Road Transport and Highways (vehicle data, VAHAN portal)",
              "NITI Aayog datasets and SDG India Index",
              "Open Government Data (OGD) Platform (data.gov.in)",
              "ISRO and DST for science and space stories",
              "Survey of India and the National Hydrographic Office (maps and coastline)",
              "NTCA and state forest departments (tiger and lion estimations)",
              "UN World Population Prospects (population and projections)",
              "Maddison Project Database and Our World in Data (long run economic and emissions data)",
              "NASA Exoplanet Archive and Epoch AI (space and AI data)",
            ].map((source) => (
              <li key={source} className="flex gap-3 items-start">
                <span
                  className="mt-1.5 w-2 h-2 rounded-full bg-cobalt shrink-0"
                  aria-hidden="true"
                />
                <span className="font-plex text-base text-muted">{source}</span>
              </li>
            ))}
          </ul>

          <hr className="border-hair my-10" />

          <h2 className="h-part mb-4">Corrections policy</h2>
          <p className="font-plex text-base text-muted leading-relaxed">
            {site.contactEmail && <>If you spot an error, write to <a href={`mailto:${site.contactEmail}`} className="underline underline-offset-2">{site.contactEmail}</a>. </>}We correct errors promptly and note the correction at the bottom of the story. Getting it right matters more than getting it first.
          </p>

          <hr className="border-hair my-10" />

          <h2 id="privacy" className="h-part mb-4 scroll-mt-28">Privacy</h2>
          <p className="font-plex text-base text-muted leading-relaxed mb-5">
            This site uses Google Analytics to count visits and see which stories people read. It sets cookies and sends Google details such as the page, the type of device and the approximate location. We use this only to improve the site. Advertising features are turned off. For visitors in the European Economic Area, the United Kingdom and Switzerland, analytics cookies are off.
          </p>
          <p className="font-plex text-base text-muted leading-relaxed">
            Numbers you enter in the calculators stay on your device. To block Google Analytics on every site, use <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Google&apos;s opt out add-on</a>. To see how Google handles data, read <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">how Google uses information from sites that use its services</a>.
          </p>
        </div>
      </div></main>

      <Footer />
    </>
  );
}
