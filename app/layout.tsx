import type { Metadata, Viewport } from "next";
import "./globals.css";
import { siteConfig } from "@/content/config";
import NoHashLinks from "@/components/NoHashLinks";
import { personJsonLd } from "@/content/ai-profile";
import ScrollReveal from "@/components/ScrollReveal";
import { REVEAL_HEAD_SCRIPT } from "@/lib/reveal";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.metaTitle,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.metaDescription,
  alternates: { types: { "text/plain": "/llms.txt" } },
  openGraph: {
    type: "website",
    title: siteConfig.metaTitle,
    description: siteConfig.metaDescription,
    siteName: siteConfig.name,
    url: siteConfig.url,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.metaTitle,
    description: siteConfig.metaDescription,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* hides the blocks that reveal on scroll before the first paint, so nothing flashes */}
        {/* who Shanica is and what's on the site, in a form AI tools and search engines read directly */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }} />
        <script dangerouslySetInnerHTML={{ __html: REVEAL_HEAD_SCRIPT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Sora:wght@600&family=Roboto:wght@400;500&display=swap"
        />
      </head>
      <body className="min-h-screen antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-6 focus:top-6 focus:z-50 focus:bg-ground focus:px-4 focus:py-2 focus:text-sm focus:text-ink"
        >
          Skip to content
        </a>
        {children}
        <NoHashLinks />
        <ScrollReveal />
      </body>
    </html>
  );
}
