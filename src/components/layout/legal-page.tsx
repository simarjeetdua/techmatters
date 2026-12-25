interface LegalPageProps {
  title: string;
  updated: string;
  sections: { heading: string; body: React.ReactNode }[];
}

export function LegalPage({ title, updated, sections }: LegalPageProps) {
  return (
    <div className="container-page py-16 sm:py-24">
      <h1 className="text-4xl font-semibold tracking-tight">{title}</h1>
      <p className="mt-4 text-sm text-muted-foreground">Last updated {updated}</p>
      <div className="mt-10 max-w-2xl space-y-10">
        {sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-xl font-semibold tracking-tight">{section.heading}</h2>
            <div className="mt-3 space-y-3 leading-7 text-muted-foreground [&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-4">
              {section.body}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
