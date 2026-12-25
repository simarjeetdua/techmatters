import Link from "next/link";
import { site } from "@/lib/site";

export function Logo() {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5 rounded-md font-semibold tracking-tight">
      <svg viewBox="0 0 24 24" className="size-6" fill="none" strokeLinecap="square" aria-hidden="true">
        <path d="M4 18 14 12 4 6" className="stroke-primary" strokeWidth="2.75" />
        <path d="M14 19.5h7" className="stroke-foreground" strokeWidth="2.5" />
      </svg>
      {site.name}
    </Link>
  );
}
