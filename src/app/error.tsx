"use client";

import Link from "next/link";
import { PageIntro } from "@/components/layout/page-intro";
import { Button } from "@/components/ui/button";

interface ErrorPageProps {
  error: Error & { digest?: string };
  retry: () => void;
}

export default function ErrorPage({ error, retry }: ErrorPageProps) {
  return (
    <PageIntro
      title="This page could not load"
      actions={
        <>
          <Button size="lg" onClick={() => retry()}>
            Try again
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/">Go home</Link>
          </Button>
        </>
      }
    >
      <p>Something failed on our side. Trying again often fixes it.</p>
      {error.digest && <p className="mt-2 font-mono text-sm">Reference: {error.digest}</p>}
    </PageIntro>
  );
}
