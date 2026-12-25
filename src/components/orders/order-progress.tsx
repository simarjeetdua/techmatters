import type { OrderView } from "@/types/order";
import { cn } from "@/lib/utils";

const stages = ["Order placed", "Payment sent", "Code delivered", "Completed"];
const stageOf: Record<OrderView["status"], number> = { "awaiting-payment": 0, checking: 1, paid: 2, completed: 3 };

export function OrderProgress({ status, className }: { status: OrderView["status"]; className?: string }) {
  const current = stageOf[status];
  return (
    <ol className={cn("grid grid-cols-4 gap-2 sm:gap-3", className)} aria-label="Order progress">
      {stages.map((label, index) => (
        <li key={label} aria-current={index === current ? "step" : undefined} className="text-xs sm:text-sm">
          <span aria-hidden="true" className="block h-1 overflow-hidden rounded-full bg-border">
            {index <= current && (
              <span className="order-bar block size-full bg-primary" style={{ animationDelay: `${index * 180}ms` }} />
            )}
          </span>
          <span className={cn("mt-2.5 block", index > current && "text-muted-foreground")}>{label}</span>
        </li>
      ))}
    </ol>
  );
}
