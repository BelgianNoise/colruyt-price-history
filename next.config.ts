import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // true also stores every product page that someone visits: too many ISR writes on Vercel.
  partialPrefetching: false,
  cacheLife: {
    // Prices change once a day. Expires late, so pages keep working while the database is down.
    prices: { stale: 300, revalidate: 900, expire: 604800 },
  },
  images: {
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default createNextIntlPlugin()(nextConfig);
