import type { NextConfig } from "next";

// Component previews live in "page.dev.tsx" files, which normal production builds ignore.
const includePreviews = process.env.NODE_ENV === "development" || process.env.DESIGN_PREVIEW === "1";

const nextConfig: NextConfig = {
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
