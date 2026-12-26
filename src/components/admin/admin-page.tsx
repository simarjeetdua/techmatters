import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { AdminNav } from "./admin-nav";

/** The frame of every owner page. Its content must call requireAdmin() before reading anything. */
export function AdminPage({ children }: { children: React.ReactNode }) {
  return (
    <div className="container-page py-10 sm:py-14">
      <Suspense fallback={<Skeleton className="h-40 w-full rounded-xl" />}>{children}</Suspense>
    </div>
  );
}

export function AdminHeading({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <AdminNav current={title} />
      <h1 className="mt-10 text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
      <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">{children}</p>
    </>
  );
}
