export interface Founder {
  name: string;
  /** The GitHub account that owns the founder's projects. */
  github: string;
  about: string;
  links: { label: string; href: string }[];
}

/** From https://simarjeet-portfolio.vercel.app and https://jayantdhakad.netlify.app (read 2026-12-30). */
export const founders: [Founder, Founder] = [
  {
    name: "Simarjeet Singh Dua",
    github: "simarjeetdua",
    about:
      "Builds full-stack products, connects them to AI models and agents, and puts them online with Docker and AWS. Built PrepFlow, Yoyo AI and WorkLance.",
    links: [
      { label: "Portfolio", href: "https://simarjeet-portfolio.vercel.app" },
      { label: "GitHub", href: "https://github.com/simarjeetdua" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/simarjeet-singh-dua-/" },
    ],
  },
  {
    name: "Jayant Dhakad",
    github: "SvAlpha",
    about:
      "Designs REST APIs, sign-in with a role for each user, and the databases behind them. Built Intervia, led the team behind Drug Inventory, and contributes to open source.",
    links: [
      { label: "Portfolio", href: "https://jayantdhakad.netlify.app" },
      { label: "GitHub", href: "https://github.com/SvAlpha" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/jayant-dhakad-63a7a82a3/" },
    ],
  },
];

/** The founder whose GitHub account holds a project. */
export const founderByGitHub = (owner: string) => founders.find((founder) => founder.github.toLowerCase() === owner.toLowerCase());
