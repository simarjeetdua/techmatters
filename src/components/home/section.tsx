import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

interface SectionProps {
  id: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}

export function Section({ id, title, description, action, className, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("container-page py-16 sm:py-24", className)}>
      <Reveal className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
        <div className="max-w-2xl">
          <h2 id={`${id}-title`} className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            {title}
          </h2>
          {description && <p className="mt-4 leading-7 text-pretty text-muted-foreground">{description}</p>}
        </div>
        {action}
      </Reveal>
      <div className="mt-10 sm:mt-12">{children}</div>
    </section>
  );
}
