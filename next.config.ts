import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingRoot: process.cwd(),
  images: {
    remotePatterns: [
      new URL("https://cdn.graphland.dev/**"),
      new URL("https://v5.airtableusercontent.com/**"),
    ],
    unoptimized: true,
  },
  // Static company deck lives in public/deck; serve it at /deck.
  async rewrites() {
    return [
      { source: "/deck", destination: "/deck/index.html" },
      { source: "/deck/", destination: "/deck/index.html" },
    ];
  },
};

export default nextConfig;
