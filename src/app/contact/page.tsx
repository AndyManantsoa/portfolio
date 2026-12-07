import type { Metadata } from "next";
import { ContactHero } from "@/components/contact/ContactHero";
import { existsSync } from "node:fs";
import path from "node:path";
import { contact } from "@/data/contact";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(`Contact | ${contact.name}`, `Contact ${contact.name}, ${contact.title}, based in ${contact.location}, about opportunities, projects, or cybersecurity.`, "/contact");

export default function ContactPage() {
  const resumeHref = existsSync(path.join(process.cwd(), "public", contact.resumePath)) ? contact.resumePath : undefined;
  return <ContactHero resumeHref={resumeHref} />;
}
