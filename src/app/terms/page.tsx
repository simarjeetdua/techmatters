import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/layout/legal-page";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "The terms for using TechMatters and the project source code it links to.",
};

const sections = [
  {
    heading: "Using this site",
    body: <p>You may browse TechMatters and create an account for free. Please do not disrupt or misuse it.</p>,
  },
  {
    heading: "Project source code",
    body: (
      <>
        <p>
          Being able to view source code does not give you every right to it. If a project has a licence, that licence
          applies.
        </p>
        <p>
          If a project has no licence, the author keeps all rights. <Link href="/contact">Ask first</Link> before you
          publish, sell or redistribute it.
        </p>
      </>
    ),
  },
  {
    heading: "Buying a project",
    body: (
      <>
        <p>
          Prices are in Indian rupees. Placing an order does not commit you to pay. You pay the author directly from your own
          UPI app, and the source code is sent after the author confirms that the payment arrived.
        </p>
        <p>
          Refunds and what you may do with the code are agreed with the author. <Link href="/contact">Ask</Link> and get the
          answer in writing before you pay.
        </p>
      </>
    ),
  },
  {
    heading: "Running projects",
    body: (
      <p>
        Projects are shared as they are, without a warranty. Read the code and its instructions before running it, and
        never use real passwords or payment details while testing.
      </p>
    ),
  },
  {
    heading: "Other services",
    body: <p>Projects may rely on other companies&apos; services. Their terms and prices apply to you when you use them.</p>,
  },
  {
    heading: "Changes",
    body: <p>These terms may change as the site grows. The date at the top shows the latest version.</p>,
  },
];

export default function TermsPage() {
  return <LegalPage title="Terms and Conditions" updated="25 December 2026" sections={sections} />;
}
