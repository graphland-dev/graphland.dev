import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingRoot: process.cwd(),
  images: { unoptimized: true },
  poweredByHeader: false,
  // Static company deck lives in public/deck; serve it at /deck.
  async rewrites() {
    return [
      { source: "/deck", destination: "/deck/index.html" },
      { source: "/deck/", destination: "/deck/index.html" },
    ];
  },
  // Addresses of the first version of the site.
  async redirects() {
    return [
      { source: "/gigs", destination: "/pricing", permanent: true },
      { source: "/projects", destination: "/work", permanent: true },
      { source: "/services/web", destination: "/services/websites", permanent: true },
      { source: "/products/pos", destination: "/products/banik", permanent: true },
      // Invoices that were already sent out return the buyer to this address.
      { source: "/bookings-status/:status", destination: "/order/status/:status", permanent: false },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: [{ key: "X-Content-Type-Options", value: "nosniff" }, { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" }, { key: "X-Frame-Options", value: "SAMEORIGIN" }] }];
  },
};

export default nextConfig;
