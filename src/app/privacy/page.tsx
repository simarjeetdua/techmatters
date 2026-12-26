import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/layout/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What information TechMatters collects, why, and how to ask about it.",
};

// Describes what the site does today. Update it when uploads (Phase 7) or analytics (Phase 10) arrive.
const sections = [
  {
    heading: "Browsing without an account",
    body: <p>The homepage, projects, project ideas, about and contact pages are open to everyone. The site does not run analytics.</p>,
  },
  {
    heading: "Your account",
    body: (
      <p>
        Buying a project, or seeing how it is built, needs a free account. Clerk provides sign-in for this site: it stores your email address and
        the details you give when you sign up, and uses cookies to keep you signed in. You can delete your account from
        your profile menu if that option is shown, or ask on the contact page.
      </p>
    ),
  },
  {
    heading: "Messages you send",
    body: (
      <p>
        The contact form saves your name, email address, subject and message so that you can get a reply. Messages may be
        delivered by email through Resend or Gmail. To limit spam, the site also keeps a scrambled form of your IP address for up to
        about an hour.
      </p>
    ),
  },
  {
    heading: "Orders and payments",
    body: (
      <p>
        An order saves your name, email address, note, the project, its price and the UPI reference you enter. Updates about it
        are emailed to you. You pay inside your own UPI app, so this site never sees your bank details, UPI PIN or balance.
      </p>
    ),
  },
  {
    heading: "Hosting records",
    body: (
      <p>
        Like any website, our hosting provider may briefly record technical details of each request, such as an IP
        address and browser type, to keep the service secure and working.
      </p>
    ),
  },
  {
    heading: "Links to other services",
    body: (
      <p>
        Links to GitHub, LinkedIn, Instagram and live project demos take you to separate services. They have their own
        privacy policies, and what you share there is covered by those.
      </p>
    ),
  },
  {
    heading: "Changes and questions",
    body: (
      <p>
        This page will change when the site starts collecting anything new. For questions, use the{" "}
        <Link href="/contact">contact page</Link>.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return <LegalPage title="Privacy Policy" updated="26 December 2026" sections={sections} />;
}
