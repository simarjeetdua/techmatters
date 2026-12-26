import Link from "next/link";
import { priceLabel } from "@/lib/labels";
import type { ProjectSummary } from "@/types/project";
import { PurchaseForm } from "./purchase-form";

/** The order form, for signed-in visitors. */
export function ProjectPurchase({ project, priceInr }: { project: ProjectSummary; priceInr: number }) {
  return (
    <section aria-labelledby="buy-title" className="container-page grid gap-12 py-14 sm:py-20 lg:grid-cols-2 lg:gap-20">
      <div>
        <Link href={`/projects/${project.slug}`} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
          {project.title}
        </Link>
        <h1 id="buy-title" className="mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          Buy {project.title}
        </h1>
        <p className="mt-6 text-6xl font-semibold tracking-tight text-primary tabular-nums sm:text-7xl">{priceLabel(priceInr)}</p>
        <p className="mt-6 max-w-md text-lg leading-8 text-pretty text-muted-foreground">
          Pay with any UPI app, such as PhonePe, Google Pay or Paytm. The source code is sent to your email once the payment is
          confirmed.
        </p>
      </div>
      <div className="rounded-xl border bg-card p-6 sm:p-8">
        <PurchaseForm slug={project.slug} />
      </div>
    </section>
  );
}
