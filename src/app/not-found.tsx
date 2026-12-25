import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/layout/page-intro";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageIntro
      title="This page does not exist"
      actions={
        <>
          <Button asChild size="lg">
            <Link href="/projects">Explore Projects</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/">Go home</Link>
          </Button>
        </>
      }
    >
      <p>The link may be out of date, or the address may have a typo.</p>
    </PageIntro>
  );
}
