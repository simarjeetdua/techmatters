import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// Only pages that open without signing in. Project pages need an account, so search engines cannot read them.
const publicPages = ["/", "/ideas", "/about", "/contact", "/privacy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPages.map((path) => ({ url: new URL(path, siteUrl).href }));
}
