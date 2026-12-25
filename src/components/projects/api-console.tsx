import type { ApiEndpoint } from "@/types/project";
import { cn } from "@/lib/utils";

const methodColour: Record<ApiEndpoint["method"], string> = {
  GET: "text-live",
  POST: "text-primary",
  PUT: "text-[oklch(0.72_0.11_235)]",
  PATCH: "text-[oklch(0.72_0.11_235)]",
  DELETE: "text-destructive",
};

export function MethodName({ method }: { method: ApiEndpoint["method"] }) {
  return <span className={cn("inline-block w-16 shrink-0 font-mono text-sm", methodColour[method])}>{method}</span>;
}

/** The opening view of a project without screens: its real routes, arriving one by one. */
export function ApiConsole({ endpoints }: { endpoints: ApiEndpoint[] }) {
  return (
    <div className="rounded-xl border bg-card shadow-2xl shadow-black/50">
      <ul aria-label="API routes" className="divide-y">
        {endpoints.map((endpoint, index) => (
          <li
            key={`${endpoint.method} ${endpoint.path}`}
            style={{ animationDelay: `${350 + index * 90}ms` }}
            className="route-in flex flex-wrap items-baseline gap-x-3 gap-y-1 px-5 py-3.5 sm:px-7"
          >
            <MethodName method={endpoint.method} />
            <span className="font-mono text-sm break-all">{endpoint.path}</span>
            <span className="w-full text-sm text-muted-foreground sm:ml-auto sm:w-auto">
              {endpoint.text}
              {endpoint.signedIn && ", signed in"}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
