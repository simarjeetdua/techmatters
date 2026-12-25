import type { Metadata } from "next";
import { ExternalLink } from "@/components/external-link";
import { PageIntro } from "@/components/layout/page-intro";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

// Interim page, replaced in Phase 4. Not indexed until then.
export const metadata: Metadata = { title: "Project Ideas", robots: { index: false } };

export default function IdeasPage() {
  return (
    <PageIntro
      title="Project ideas are on the way"
      actions={
        <>
          <Button asChild size="lg">
            <ExternalLink href={site.social.linkedin}>Suggest an idea</ExternalLink>
          </Button>
        </>
      }
    >
      <p>
        This page will suggest what to build next, sorted by difficulty and topic. Have an idea already? Send it on LinkedIn.
      </p>
    </PageIntro>
  );
}
