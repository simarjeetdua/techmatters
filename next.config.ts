import type { NextConfig } from "next";

// Component previews live in "page.dev.tsx" files, which normal production builds ignore.
const includePreviews = process.env.NODE_ENV === "development" || process.env.DESIGN_PREVIEW === "1";

const nextConfig: NextConfig = {
  // Browser tests build here, so they never overwrite the build that "npm start" serves.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  poweredByHeader: false,
  pageExtensions: ["ts", "tsx", ...(includePreviews ? ["dev.tsx"] : [])],
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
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
