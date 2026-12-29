import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Analytics from "@/components/Analytics";

// Headings and large numbers. IBM Plex Sans Condensed carries a serifed capital I and packs long titles tightly.
// The variable keeps its old name so every font-playfair class picks up the new face.
// size-adjust brings it to the scale of the layouts, which were drawn for a smaller face.
const display = localFont({
  variable: "--font-playfair",
  display: "swap",
  declarations: [{ prop: "size-adjust", value: "86%" }],
  src: [{ path: "./fonts/ibm-plex-sans-condensed-latin-600-normal.woff2", weight: "600", style: "normal" }],
});

// Body sans. IBM Plex Sans also has a serifed capital I, so I and l never look alike.
const plex = localFont({
  variable: "--font-ibm-plex-sans",
  display: "swap",
  src: [
    { path: "./fonts/ibm-plex-sans-latin-300-normal.woff2", weight: "300", style: "normal" },
    { path: "./fonts/ibm-plex-sans-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/ibm-plex-sans-latin-400-italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/ibm-plex-sans-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/ibm-plex-sans-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
});

export const metadata: Metadata = {
  title: "SankhyaIQ | Data Stories from India and the World",
  description:
    "Charts and dashboards on India and the world: money, people, places and nature. Every number names its source.",
  metadataBase: new URL("https://www.sankhyaiq.in"),
  applicationName: "SankhyaIQ",
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: {
    siteName: "SankhyaIQ",
    type: "website",
    locale: "en_IN",
    images: [{ url: "/images/share/default.jpg", width: 1200, height: 630, alt: "SankhyaIQ" }],
  },
  twitter: { card: "summary_large_image", images: ["/images/share/default.jpg"] },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body className={`${display.variable} ${plex.variable} font-plex bg-paper text-navy antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
