/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // no "X-Powered-By: Next.js" header, and no source maps in the browser
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  // the site can't be shown inside another site's page
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      {
        // images and videos: search engines don't keep them (so AI answers can't use them),
        // and browsers keep them for a day instead of re-checking on every visit
        source: "/:all*(webp|png|jpg|jpeg|gif|avif|svg|mp4|webm|mov)",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, noarchive" },
          { key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
