import Link from "next/link";
import { Button } from "@/components/ui/button";

export function IdeaCallout() {
  return (
    <div className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t pt-8">
      <p className="text-xl font-medium tracking-tight text-balance">Have an idea? Let&apos;s build something together.</p>
      <Button asChild size="lg">
        <Link href="/contact">Suggest a Project</Link>
      </Button>
    </div>
  );
}
