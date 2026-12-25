import type { Metadata } from "next";
import { ExternalLink } from "@/components/external-link";
import { PageIntro } from "@/components/layout/page-intro";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

// Interim page, replaced in Phase 5. Not indexed until then.
export const metadata: Metadata = { title: "Explore Projects", robots: { index: false } };

export default function ProjectsPage() {
  return (
    <PageIntro
      title="The project library is being built"
      actions={
        <>
          <Button asChild size="lg">
            <ExternalLink href={site.social.github}>Browse on GitHub</ExternalLink>
          </Button>
        </>
      }
    >
      <p>
        Screenshots, setup guides and one-click launching are coming here. Until then, you can browse the source code on GitHub.
      </p>
    </PageIntro>
  );
}
