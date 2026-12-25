interface PageIntroProps {
  title: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
}

export function PageIntro({ title, children, actions }: PageIntroProps) {
  return (
    <div className="container-page flex-1 py-20 sm:py-28">
      <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{title}</h1>
      <div className="mt-5 max-w-xl text-lg leading-8 text-pretty text-muted-foreground">{children}</div>
      {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
    </div>
  );
}
