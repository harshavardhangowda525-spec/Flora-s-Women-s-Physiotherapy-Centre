import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Plain files, served by Cloudflare. See wrangler.jsonc.
  output: "export",
  images: {
    // scripts/photos.mjs writes these sizes after the build.
    loader: "custom",
    loaderFile: "./src/lib/photo-loader.ts",
    deviceSizes: [480, 828, 1200, 1680, 2400],
    imageSizes: [320],
  },
  experimental: {
    // One landing page, mostly first-time visitors: skip the stylesheet request.
    inlineCss: true,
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
