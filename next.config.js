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
          // asks AI tools not to train on the pages or images (honoured by some, ignored by others)
          { key: "X-Robots-Tag", value: "noai, noimageai" },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
