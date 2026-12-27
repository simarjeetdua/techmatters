/** Taken from the project brief and https://simarjeet-portfolio.vercel.app (read 2026-12-25). */
export const developer = {
  name: "Simarjeet Singh Dua",
  summary:
    "Simarjeet Singh Dua is the founder and developer of TechMatters. He is a full-stack developer and computer science student in Indore, India, working across backend engineering, cloud and AI.",
  /** For search engines and link previews only. It is never shown on a page. */
  portrait: { src: "/simarjeet-singh-dua.jpg", alt: "Simarjeet Singh Dua, founder of TechMatters" },
  positioning: ["Full-Stack Developer", "Backend Engineering", "Cloud & AI Engineering"],
  introduction:
    "I'm a Computer Science undergraduate who enjoys building modern web applications, backend systems, cloud-deployed services, and AI-powered products.",
  university: "Shri Vaishnav Vidyapeeth Vishwavidyalaya",
  education: "B.Tech Computer Science Engineering, Shri Vaishnav Vidyapeeth Vishwavidyalaya, Indore, 2027",
  skills: [
    { area: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
    { area: "Backend", items: ["Node.js", "Express", "MongoDB", "Socket.IO"] },
    { area: "Cloud", items: ["AWS", "Docker", "GitHub Actions"] },
    { area: "AI", items: ["LangChain", "Mistral AI", "MCP servers", "RAG"] },
  ],
  achievements: [
    {
      title: "Cloud deployment",
      text: "Deployed a containerised application on AWS with ECR, ECS and an Application Load Balancer.",
    },
    { title: "Payments", text: "Integrated Razorpay and Cashfree payment gateways into full-stack applications." },
    { title: "AI applications", text: "Built with LLM integrations, LangChain, MCP servers and multi-agent workflows." },
    { title: "Leadership", text: "General Secretary of the Ameya Esports Club, running tournaments and campus events." },
  ],
} as const;
