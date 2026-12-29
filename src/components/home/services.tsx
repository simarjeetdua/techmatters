import { ArrowRightIcon, CheckIcon } from "lucide-react";
import Link from "next/link";
import { Fragment } from "react";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Section } from "./section";
import { AgentDiagram, ApiDiagram, CloudDiagram, LlmDiagram, PaymentDiagram, StackDiagram } from "./service-diagrams";

// Each service names a project on this site that already does it, and lists only what that work shows.
const services = [
  {
    title: "Full-stack web apps",
    text: "A complete product, from the first screen to the database behind it.",
    included: [
      "Pages that fit phones and desktops",
      "Accounts with a role for each kind of user",
      "Dashboards that show what is happening",
    ],
    stack: "React, Node.js, Express, MongoDB",
    proof: [{ title: "WorkLance", href: "/projects/worklance" }, { title: "Drug Inventory", href: "/projects/drug-inventory" }],
    diagram: <StackDiagram />,
  },
  {
    title: "LLM and AI integration",
    text: "A large language model connected to your product, with its keys kept on the server.",
    included: [
      "Answers that appear as they are written",
      "Live web search when a question needs it",
      "Memory of earlier conversations",
    ],
    stack: "Mistral AI, Google Gemini, LangChain",
    proof: [{ title: "Yoyo AI", href: "/projects/yoyo-ai-chatbot" }, { title: "Intervia", href: "/projects/intervia" }],
    diagram: <LlmDiagram />,
  },
  {
    title: "AI agents and assistants",
    text: "Assistants that pass each job to a specialist agent and use your data to finish it.",
    included: [
      "A supervisor that picks the right agent",
      "Tools that reach your own data",
      "Useful facts remembered for next time",
    ],
    stack: "LangChain, Model Context Protocol",
    proof: [{ title: "PrepFlow", href: "/projects/prepflow" }],
    diagram: <AgentDiagram />,
  },
  {
    title: "APIs and secure sign-in",
    text: "A clear REST API for your website or mobile app, with accounts built in.",
    included: ["Hashed passwords and signed logins", "Routes that check who is asking", "Protective security headers"],
    stack: "Node.js, Express, JWT, bcrypt",
    proof: [{ title: "Student Auth System", href: "/projects/student-auth-system" }],
    diagram: <ApiDiagram />,
  },
  {
    title: "Payments and business systems",
    text: "Customers, bookings, payments and invoices together in one place for your team.",
    included: [
      "Online payments verified by the server",
      "Invoices created after payment",
      "Support requests tracked alongside",
    ],
    stack: "Razorpay, Express, MongoDB",
    proof: [{ title: "BookFlow CRM", href: "/projects/bookflow-crm" }],
    diagram: <PaymentDiagram />,
  },
  {
    title: "Cloud and real-time",
    text: "Your app packed into one container and put online, ready for people to use together.",
    included: ["One Docker image for the whole app", "Deployment on AWS or Vercel", "Live updates between users"],
    stack: "Docker, AWS, Socket.IO",
    proof: [{ title: "Real-Time User Editor", href: "/projects/real-time-user-editor" }],
    diagram: <CloudDiagram />,
  },
];

export function Services() {
  return (
    <Section
      id="services"
      title="What we can build for you"
      description="Buy a finished project, or have one made. Every service here is backed by a project you can look through."
      action={
        <Button asChild size="lg">
          <Link href="/contact">Request a service</Link>
        </Button>
      }
    >
      <ul className="grid border-t border-l md:grid-cols-2 lg:grid-cols-3">
        {services.map(({ title, text, included, stack, proof, diagram }, index) => (
          <li key={title} className="group/service border-r border-b transition-colors duration-500 hover:bg-card">
            <Reveal index={index % 3} className="service flex h-full flex-col p-6 sm:p-8">
              {diagram}
              <h3 className="mt-7 text-xl font-semibold tracking-tight">{title}</h3>
              <p className="mt-3 leading-7 text-pretty text-muted-foreground">{text}</p>
              <ul className="mt-5 mb-7 space-y-2.5 text-sm leading-6">
                {included.map((item) => (
                  <li key={item} className="flex gap-3">
                    <CheckIcon aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-auto border-t pt-5 text-sm leading-6 text-muted-foreground">
                <p>{stack}</p>
                <p className="mt-1">
                  Seen in{" "}
                  {proof.map((project, position) => (
                    <Fragment key={project.href}>
                      {position > 0 && " and "}
                      <Link
                        href={project.href}
                        className="inline-flex items-center gap-1.5 text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-primary"
                      >
                        {project.title}
                        {position === proof.length - 1 && (
                          <ArrowRightIcon
                            aria-hidden="true"
                            className="size-3.5 transition-transform duration-300 ease-out-soft group-hover/service:translate-x-1"
                          />
                        )}
                      </Link>
                    </Fragment>
                  ))}
                </p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
