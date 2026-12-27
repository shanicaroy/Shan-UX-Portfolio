import type { Metadata, Viewport } from "next";
import "./globals.css";
import { siteConfig } from "@/content/config";
import NoHashLinks from "@/components/NoHashLinks";
import SiteGuard from "@/components/SiteGuard";
import ScrollReveal from "@/components/ScrollReveal";
import { REVEAL_HEAD_SCRIPT } from "@/lib/reveal";

const AUTOMATION_SCRIPT =
  "try{var n=navigator;if(n.webdriver&&!/Googlebot|bingbot|DuckDuckBot|Applebot|YandexBot|Baiduspider|LinkedInBot/i.test(n.userAgent)&&location.pathname!=='/for-ai'){document.documentElement.style.visibility='hidden';location.replace('/for-ai')}}catch(e){}";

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
  // asks Framer's "HTML to Framer" import not to copy these pages
  other: { "framer-html-plugin": "disable" },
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
        {/* automated browsers (Playwright, Selenium and the AI agents built on them) go to the AI profile; search engines don't */}
        <script dangerouslySetInnerHTML={{ __html: AUTOMATION_SCRIPT }} />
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
        <SiteGuard />
        <ScrollReveal />
        {/* ownership mark: in every page's HTML, invisible on screen and to screen readers;
            search the web for the code now and then to find copies of the site */}
        <div
          aria-hidden="true"
          data-owner="work.shanicaroy.com"
          style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap", pointerEvents: "none", opacity: 0 }}
        >
          Design, code and content © Shanica Roy · work.shanicaroy.com · SRW-9M3T-2026
        </div>
      </body>
    </html>
  );
}
