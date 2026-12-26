export const site = {
  name: "TechMatters",
  tagline: "Explore. Preview. Clone. Build.",
  description: "Explore, suggest and buy real full-stack projects with source code, by Simarjeet Singh Dua.",
  author: "Simarjeet Singh Dua",
  social: {
    github: "https://github.com/simarjeetdua",
    portfolio: "https://simarjeet-portfolio.vercel.app",
    linkedin: "https://www.linkedin.com/in/simarjeet-singh-dua-/",
    instagram: "https://www.instagram.com/4.simhr/",
  },
} as const;

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
