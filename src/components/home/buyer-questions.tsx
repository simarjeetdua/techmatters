import { ChevronDownIcon } from "lucide-react";
import { Section } from "./section";

// Every answer repeats what the order pages, project pages and terms really do. Keep them in step.
const questions = [
  {
    question: "Where can I buy full-stack projects with source code?",
    answer:
      "Here. Pick a React, Next.js, Node.js, MongoDB or AI project, look at its screens and features, and place an order from its page. You buy directly from the developer who sells it.",
  },
  {
    question: "What do I get when I buy a project?",
    answer:
      "The source code, plus the setup steps, which are here on the site: what to install, the commands to run and the environment variables to fill in. You run it on your own computer, in VS Code or any other editor.",
  },
  {
    question: "How do I pay, and when does the code arrive?",
    answer:
      "Pay by UPI, with a QR code or an app such as PhonePe, Google Pay or Paytm. The developer checks each payment by hand and then sends the code. You can follow every step on your order page.",
  },
  {
    question: "Can I look at a project before paying?",
    answer:
      "Yes. Screens, features and prices are open to everyone, and some projects have a live demo. A free account also opens the architecture and setup steps. Placing an order does not commit you to pay.",
  },
  {
    question: "Can I use a project in my own work or ask for changes?",
    answer:
      "Ask first. What you may do with the code, refunds and custom changes are agreed with the developer, in writing, before you pay.",
  },
];

export function BuyerQuestions() {
  return (
    <Section id="questions" title="Questions before you buy">
      <div className="max-w-3xl divide-y border-y">
        {questions.map(({ question, answer }, index) => (
          <details key={question} open={index === 0} className="question group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
              <h3 className="font-medium">{question}</h3>
              <ChevronDownIcon
                aria-hidden="true"
                className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
              />
            </summary>
            <p className="max-w-2xl pb-6 leading-7 text-pretty text-muted-foreground">{answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
