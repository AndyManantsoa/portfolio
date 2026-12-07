import type { Metadata } from "next";
import { contact } from "@/data/contact";

export const siteUrl = "https://andy-manantsoa.vercel.app";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      type: "website",
      locale: "en_US",
      url: path,
      siteName: contact.name,
    },
  };
}
