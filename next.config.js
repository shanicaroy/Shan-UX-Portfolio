/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // no "X-Powered-By: Next.js" header, and no source maps in the browser
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  // Standard browser-safety headers only. Nothing here blocks copying, embedding,
  // crawlers or AI screeners (the anti-copy and anti-embed layers were removed
  // on 5 Dec 2026).
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
