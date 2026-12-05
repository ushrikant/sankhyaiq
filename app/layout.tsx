import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Display serif for headings. Instrument Serif carries a serifed capital I.
// The variable keeps its old name so every font-playfair class picks up the new face.
const display = localFont({
  variable: "--font-playfair",
  display: "swap",
  src: [
    { path: "./fonts/instrument-serif-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/instrument-serif-latin-400-italic.woff2", weight: "400", style: "italic" },
  ],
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
    "Numbers made visual. Facts made beautiful. SankhyaIQ is India's home for data storytelling across science, society, maps, nature, economy and more.",
  metadataBase: new URL("https://sankhyaiq.in"),
  openGraph: {
    siteName: "SankhyaIQ",
    type: "website",
    locale: "en_IN",
  },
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
      </body>
    </html>
  );
}
