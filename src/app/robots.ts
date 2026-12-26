import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// Private pages are kept out of search by their own "noindex" setting, which crawlers must be allowed to read.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", siteUrl).href,
  };
}
