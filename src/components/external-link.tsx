import { ArrowUpRightIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function ExternalLink({ className, children, ...props }: React.ComponentProps<"a"> & { href: string }) {
  return (
    <a target="_blank" rel="noopener noreferrer" className={cn("inline-flex items-center gap-1", className)} {...props}>
      {children}
      <ArrowUpRightIcon className="size-3.5 opacity-60" aria-hidden="true" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
