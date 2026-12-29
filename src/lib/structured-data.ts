import { site, siteUrl } from "@/lib/site";

const absolute = (path: string) => new URL(path, siteUrl).href;

/** The startup itself. Search engines are told about the business, not about either founder. */
export const organization = {
  "@type": "Organization",
  "@id": absolute("/#techmatters"),
  name: site.name,
  url: absolute("/"),
  logo: absolute("/icon.svg"),
  description: site.description,
};

/** Homepage: the site's name, and who publishes it. */
export const homeData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": absolute("/#website"),
      name: site.name,
      url: absolute("/"),
      description: site.description,
      publisher: { "@id": organization["@id"] },
    },
    organization,
  ],
};
