import { Reveal } from "@/components/motion/reveal";
import { Section } from "./section";

const steps = [
  { title: "Discover", text: "Browse full-stack projects and explore their technologies." },
  { title: "Preview", text: "Explore screenshots, features, architecture, and live demos." },
  {
    title: "Launch",
    text: "Pay by UPI, receive the source code by email, and follow the setup steps in VS Code.",
  },
];

export function HowItWorks() {
  return (
    <Section id="how-it-works" title="From finding a project to running it">
      <ol className="grid gap-10 md:grid-cols-3 md:gap-0">
        {steps.map((step, index) => (
          <li key={step.title}>
            <Reveal index={index} className="md:pr-10">
              <div className="relative h-px bg-border md:-mr-10">
                <span aria-hidden="true" className="draw-line absolute inset-0 bg-primary" />
              </div>
              <p className="mt-6 flex items-baseline gap-3">
                <span aria-hidden="true" className="font-mono text-sm text-primary">
                  {index + 1}
                </span>
                <strong className="text-xl font-semibold tracking-tight">{step.title}</strong>
              </p>
              <p className="mt-3 max-w-sm leading-7 text-muted-foreground">{step.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
