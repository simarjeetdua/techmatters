import { site } from "@/lib/site";

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-6 py-24">
      <p className="font-mono text-sm text-muted-foreground">{site.name}</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        {site.tagline}
      </h1>
      <p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">
        A place to discover real full-stack projects and open their source code in your own editor. The site is under
        construction.
      </p>
    </main>
  );
}
