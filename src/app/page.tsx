import type { Metadata } from "next";
import { LandingHero, BuildBreakSelector } from "@/components/landing/Hero";

import { AboutSections } from "@/components/about/AboutSections";
import { contact } from "@/data/contact";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(`${contact.name} | ${contact.title}`, `${contact.title}. Explore my projects and security learning.`, "/");

export default function Home() {
  return (
    <>
      <LandingHero />
      <BuildBreakSelector />
      <AboutSections />
    </>
  );
}
