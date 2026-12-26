import Link from "next/link";
import { priceLabel } from "@/lib/labels";
import type { OwnerSummary } from "@/types/admin";
import { AdminHeading } from "./admin-page";

export function Overview({ summary }: { summary: OwnerSummary }) {
  const waiting = summary.toCheck + summary.newMessages;
  const rows = [
    { label: "Payments to check", value: summary.toCheck, href: "/admin/orders", urgent: summary.toCheck > 0 },
    { label: "New messages", value: summary.newMessages, href: "/admin/messages", urgent: summary.newMessages > 0 },
    { label: "Waiting for the buyer to pay", value: summary.awaitingPayment, href: "/admin/orders" },
    { label: "Projects sold", value: summary.sold, href: "/admin/orders" },
    { label: "Confirmed payments", value: priceLabel(summary.receivedInr), href: "/admin/orders" },
    { label: "Published projects", value: `${summary.published} of ${summary.projects}`, href: "/admin/projects" },
  ];
  return (
    <>
      <AdminHeading title="Overview">
        {waiting === 0 ? "Nothing is waiting for you." : `${waiting} ${waiting === 1 ? "thing needs" : "things need"} your attention.`}
      </AdminHeading>
      <ul className="mt-10 grid border-t border-l sm:grid-cols-2 lg:grid-cols-3">
        {rows.map(({ label, value, href, urgent }, index) => (
          <li key={label} className="route-in border-r border-b" style={{ animationDelay: `${index * 60}ms` }}>
            <Link href={href} className="block p-6 transition-colors hover:bg-card sm:p-8">
              <span className="block text-sm text-muted-foreground">{label}</span>
              <span className={`mt-2 block text-3xl font-semibold tabular-nums ${urgent ? "text-primary" : ""}`}>{value}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
