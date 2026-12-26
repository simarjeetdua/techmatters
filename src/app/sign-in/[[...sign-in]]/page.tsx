import { SignIn } from "@clerk/nextjs";
import type { Metadata } from "next";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = { title: "Sign in", robots: { index: false } };

export default function SignInPage() {
  return (
    <div className="container-page grid flex-1 items-center gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:gap-20">
      <div>
        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Sign in to TechMatters</h1>
        <p className="mt-5 max-w-md text-lg leading-8 text-pretty text-muted-foreground">
          A free account lets you buy projects, track your orders, and see the architecture and setup steps of each one.
        </p>
      </div>
      <div className="flex min-h-[26rem] justify-center">
        <Suspense fallback={<Skeleton className="h-[26rem] w-full max-w-sm rounded-xl" />}>
          <SignIn />
        </Suspense>
      </div>
    </div>
  );
}
