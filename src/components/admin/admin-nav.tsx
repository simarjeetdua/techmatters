import Link from "next/link";

const pages = [
  { label: "Overview", href: "/admin" },
  { label: "Orders", href: "/admin/orders" },
  { label: "Messages", href: "/admin/messages" },
  { label: "Projects", href: "/admin/projects" },
  { label: "Admins", href: "/admin/team" },
];

export function AdminNav({ current }: { current: string }) {
  return (
    <nav aria-label="Admin" className="border-b">
      <ul className="flex flex-wrap gap-x-7">
        {pages.map(({ label, href }) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={label === current ? "page" : undefined}
              className="-mb-px block border-b-2 border-transparent py-3 text-sm text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:border-primary aria-[current=page]:text-foreground"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
