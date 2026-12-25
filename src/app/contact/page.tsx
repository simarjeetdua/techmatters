import type { Metadata } from "next";
import { ExternalLink } from "@/components/external-link";
import { PageIntro } from "@/components/layout/page-intro";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

// Interim page, replaced in Phase 4. Not indexed until then.
export const metadata: Metadata = { title: "Contact", robots: { index: false } };

export default function ContactPage() {
  return (
    <PageIntro
      title="Get in touch"
      actions={
        <>
          <Button asChild size="lg">
            <ExternalLink href={site.social.linkedin}>Message on LinkedIn</ExternalLink>
          </Button>
          <Button asChild size="lg" variant="outline">
            <ExternalLink href={site.social.instagram}>Instagram</ExternalLink>
          </Button>
        </>
      }
    >
      <p>
        Ask about a project, discuss a collaboration or request custom development. A contact form is coming; for now, use LinkedIn or Instagram.
      </p>
    </PageIntro>
  );
}
