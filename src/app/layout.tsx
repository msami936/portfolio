import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { profile, site } from "@/content/site";
import { themeInitScript } from "@/lib/theme";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });
const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const title = `${profile.name} — Software Engineer & AI Engineer`;
const description =
  "Software Engineer and MSc Computer Science student at the University of Helsinki. Full-stack engineering (React, Next.js, Node.js, Python, Laravel) and AI engineering research on LLMs, RAG and multi-agent systems.";

export const metadata: Metadata = {
  // Origin only: Next adds basePath to file-based metadata (icons, OG image)
  // itself, so a base with a path would double it.
  metadataBase: new URL(new URL(site.url).origin),
  title: { default: title, template: `%s — ${profile.name}` },
  description,
  applicationName: `${profile.name} Portfolio`,
  authors: [{ name: profile.name, url: site.url }],
  creator: profile.name,
  keywords: [
    "Muhammad Sami",
    "Software Engineer",
    "Full-Stack Engineer",
    "AI Engineer",
    "AI Research Engineer",
    "LLM",
    "RAG",
    "Multi-Agent Systems",
    "SWE-bench",
    "University of Helsinki",
    "Next.js",
    "React",
    "Python",
    "Kubernetes",
    "Helsinki",
    "Finland",
  ],
  alternates: { canonical: `${site.url}/` },
  openGraph: {
    type: "profile",
    locale: site.locale,
    url: site.url,
    siteName: profile.name,
    title,
    description,
    firstName: "Muhammad",
    lastName: "Sami",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#08080a",
  colorScheme: "dark light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geist.variable} ${geistMono.variable} ${instrument.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-dvh overflow-x-clip">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-paper focus:px-4 focus:py-2 focus:text-ink-950"
        >
          Skip to content
        </a>
        <SmoothScroll>{children}</SmoothScroll>
        <div className="grain" aria-hidden />
      </body>
    </html>
  );
}
