import type { Metadata } from "next";
import { ExternalLink } from "@/components/external-link";
import { PageIntro } from "@/components/layout/page-intro";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

// Interim page, replaced in Phase 4. Not indexed until then.
export const metadata: Metadata = { title: "About", robots: { index: false } };

export default function AboutPage() {
  return (
    <PageIntro
      title="Simarjeet Singh Dua"
      actions={
        <>
          <Button asChild size="lg">
            <ExternalLink href={site.social.github}>GitHub</ExternalLink>
          </Button>
          <Button asChild size="lg" variant="outline">
            <ExternalLink href={site.social.linkedin}>LinkedIn</ExternalLink>
          </Button>
        </>
      }
    >
      <p>
        Full-stack developer working across backend engineering, cloud and AI. DevLaunch is where the projects live.
      </p>
    </PageIntro>
  );
}
