export const site = {
  name: "TechMatters",
  tagline: "Explore. Preview. Clone. Build.",
  description: "Explore, suggest and buy real full-stack projects with source code, or have one built for you.",
  instagram: "https://www.instagram.com/4.simhr/",
} as const;

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
