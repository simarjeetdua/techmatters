import Link from "next/link";
import { PageIntro } from "@/components/layout/page-intro";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

export default function HomePage() {
  return (
    <PageIntro
      title={site.tagline}
      actions={
        <>
          <Button asChild size="lg">
            <Link href="/projects">Explore Projects</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/about">About the developer</Link>
          </Button>
        </>
      }
    >
      <p>
        A place to discover real full-stack projects and open their source code in your own editor. The site is under
        construction.
      </p>
    </PageIntro>
  );
}
