import { ExternalLink } from "@/components/external-link";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { developer } from "@/lib/developer";
import { site } from "@/lib/site";

const profileLinks = [
  { label: "GitHub", href: site.social.github },
  { label: "LinkedIn", href: site.social.linkedin },
  { label: "Instagram", href: site.social.instagram },
  { label: "Portfolio", href: site.social.portfolio },
];

export function DeveloperProfile({ as: Heading = "h2" }: { as?: "h1" | "h2" }) {
  const SubHeading = Heading === "h1" ? "h2" : "h3";
  return (
    <section aria-labelledby="developer-title" className="container-page py-16 sm:py-24">
      <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
        <div>
          <Heading id="developer-title" className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            {developer.name}
          </Heading>
          <p className="mt-4 text-primary">{developer.positioning.join(" | ")}</p>
          <p className="mt-6 max-w-xl text-lg leading-8 text-pretty text-muted-foreground">{developer.introduction}</p>
          <p className="mt-4 max-w-xl text-sm leading-6 text-muted-foreground">{developer.education}</p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {profileLinks.map((link) => (
              <li key={link.href}>
                <Button asChild variant="outline">
                  <ExternalLink href={link.href}>{link.label}</ExternalLink>
                </Button>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <SubHeading className="font-medium">Technical skills</SubHeading>
          <dl className="mt-4 divide-y border-y">
            {developer.skills.map((group) => (
              <div key={group.area} className="grid grid-cols-[6.5rem_1fr] gap-4 py-4">
                <dt className="text-muted-foreground">{group.area}</dt>
                <dd>{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <SubHeading className="mt-16 font-medium">Selected achievements</SubHeading>
      <ul className="mt-5 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {developer.achievements.map((achievement, index) => (
          <li key={achievement.title}>
            <Reveal index={index} className="border-t border-foreground/25 pt-4">
              <p className="font-medium">{achievement.title}</p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{achievement.text}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
