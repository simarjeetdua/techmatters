import { developer } from "@/lib/developer";
import { site, siteUrl } from "@/lib/site";

const absolute = (path: string) => new URL(path, siteUrl).href;

// Fixed identifiers let search engines see that every page means the same person and the same site.
const personId = absolute("/about#simarjeet-singh-dua");
const organizationId = absolute("/#techmatters");

/** The founder. The facts are also written on the About page; the portrait is given to search engines only. */
const person = {
  "@type": "Person",
  "@id": personId,
  name: developer.name,
  givenName: "Simarjeet Singh",
  familyName: "Dua",
  url: absolute("/about"),
  image: absolute(developer.portrait.src),
  jobTitle: "Founder and full-stack developer",
  description: developer.summary,
  disambiguatingDescription: `Founder of ${site.name} and computer science student in Indore, India`,
  worksFor: { "@id": organizationId },
  affiliation: { "@type": "CollegeOrUniversity", name: developer.university },
  knowsAbout: developer.skills.flatMap((group) => group.items),
  sameAs: Object.values(site.social),
};

const organization = {
  "@type": "Organization",
  "@id": organizationId,
  name: site.name,
  url: absolute("/"),
  logo: absolute("/icon.svg"),
  description: site.description,
  founder: { "@id": personId },
};

/** Homepage: the site's name, and who founded it. */
export const homeData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": absolute("/#website"),
      name: site.name,
      url: absolute("/"),
      description: site.description,
      publisher: { "@id": organizationId },
    },
    organization,
    person,
  ],
};

/** About page: a profile whose subject is the founder. */
export const profileData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": absolute("/about#page"),
      url: absolute("/about"),
      mainEntity: { "@id": personId },
      primaryImageOfPage: person.image,
    },
    person,
    organization,
  ],
};
