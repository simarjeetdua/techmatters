import type { Metadata } from "next";
import { ContactSection } from "@/components/contact/contact-section";

export const metadata: Metadata = {
  title: "Contact and custom projects",
  description: "Ask about a project, discuss a collaboration or request custom development from Simarjeet Singh Dua.",
};

export default function ContactPage() {
  return <ContactSection as="h1" />;
}
