import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // The dev-only "N" badge sat on top of the footer text
  devIndicators: false,
  images: {
    // Placeholder photos from Wikimedia Commons
    remotePatterns: [new URL("https://upload.wikimedia.org/wikipedia/commons/**")],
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

export default nextConfig;
