/** Taken from the project brief and https://simarjeet-portfolio.vercel.app (read 2026-12-25). */
export const developer = {
  name: "Simarjeet Singh Dua",
  positioning: ["Full-Stack Developer", "Backend Engineering", "Cloud & AI Engineering"],
  introduction:
    "I'm a Computer Science undergraduate who enjoys building modern web applications, backend systems, cloud-deployed services, and AI-powered products.",
  education: "B.Tech Computer Science Engineering, Shri Vaishnav Vidyapeeth Vishwavidyalaya, 2027",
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
