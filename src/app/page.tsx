import type { Metadata } from "next";
import Link from "next/link";
import { ContactSection } from "@/components/contact/contact-section";
import { BuyerQuestions } from "@/components/home/buyer-questions";
import { FeaturedProjects } from "@/components/home/featured-projects";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { PortfolioIntro } from "@/components/home/portfolio-intro";
import { Section } from "@/components/home/section";
import { Services } from "@/components/home/services";
import { WhyTechMatters } from "@/components/home/why-tech-matters";
import { IdeaCallout } from "@/components/ideas/idea-callout";
import { IdeaExplorer } from "@/components/ideas/idea-explorer";
import { Button } from "@/components/ui/button";
import { site, siteUrl } from "@/lib/site";
import { getProjectIdeas } from "@/server/services/ideas";
import { getFeaturedProjects } from "@/server/services/projects";

export const metadata: Metadata = {
  title: { absolute: "TechMatters: buy full-stack projects with source code" },
  description:
    "Buy real full-stack projects with complete source code: React, Next.js, Node.js, MongoDB and AI. See how each one is built, pay by UPI and get setup steps.",
};

// Tells search engines the site's name and who runs it.
const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: new URL("/", siteUrl).href,
  description: site.description,
  publisher: { "@type": "Person", name: site.author, sameAs: Object.values(site.social) },
};

export default async function HomePage() {
  const [{ projects, total }, ideas] = await Promise.all([getFeaturedProjects(), getProjectIdeas()]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <PortfolioIntro />
      <FeaturedProjects projects={projects} />
      <Hero projects={projects} total={total} />
      <Services />
      <HowItWorks />
      <WhyTechMatters />
      {ideas.length > 0 && (
        <Section
          id="ideas"
          title="Not sure what to build?"
          description="Pick a level or a topic for a project idea, what it should include and what you would learn."
          action={
            <Button asChild variant="outline">
              <Link href="/ideas">See all ideas</Link>
            </Button>
          }
        >
          <IdeaExplorer ideas={ideas} />
          <IdeaCallout />
        </Section>
      )}
      <BuyerQuestions />
      <ContactSection />
    </>
  );
}
