import type { StaticImageData } from "next/image";
import awsPreview from "../../public/certifications/aws-preview.webp";
import networksPreview from "../../public/certifications/nptel-networks-preview.webp";
import iotPreview from "../../public/certifications/nptel-iot-preview.webp";
import mernPreview from "../../public/certifications/mern-preview.webp";
import webdevPreview from "../../public/certifications/webdev-preview.webp";
import fortinetPreview from "../../public/certifications/fortinet-preview.webp";

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  category: string;
  year?: number;
  href?: string;
  preview?: StaticImageData;
  assetNotice?: string;
  distinction?: string;
  score?: string;
  onlineAssignments?: string;
  proctoredExam?: string;
  duration?: string;
  date?: string;
}

// Titles and documents are taken from the supplied certificate originals.
export const certifications: Certification[] = [
  {
    id: "fortinet-ns1",
    title: "Cybersecurity and Cloud Fundamentals 1.0",
    issuer: "Fortinet",
    category: "Security · Course completion certificate",
    href: "/certifications/Fortinet-NS1.pdf",
    preview: fortinetPreview,
  },
  {
    id: "nptel-introduction-to-iot",
    title: "Introduction to Internet of Things",
    issuer: "NPTEL – IIT Kharagpur",
    category: "IoT · Elite · 88%",
    distinction: "Elite",
    score: "88%",
    onlineAssignments: "25/25",
    proctoredExam: "63/75",
    duration: "12 weeks",
    date: "July–October 2026",
    href: "/certifications/NPTEL-IOT.pdf",
    preview: iotPreview,
  },
  {
    id: "aws-cloud-practitioner-essentials",
    title: "AWS Cloud Practitioner Essentials",
    issuer: "AWS",
    category: "Cloud · Course completion",
    href: "/certifications/AWS-Certificate.pdf",
    preview: awsPreview,
  },
  {
    id: "nptel-computer-networks",
    title: "Computer Networks And Internet Protocol",
    issuer: "NPTEL",
    category: "Networking · Course completion certificate",
    href: "/certifications/Computer%20Networks%20And%20Internet%20Protocol.pdf",
    preview: networksPreview,
  },
  {
    id: "mind-luster-mern-stack",
    title: "MERN Stack series",
    issuer: "Mind Luster",
    category: "Web development · Course completion",
    href: "/certifications/MERN.pdf",
    preview: mernPreview,
  },
  {
    id: "mind-luster-link-persistency",
    title: "Link persistency in web development for developers",
    issuer: "Mind Luster",
    category: "Web development · Course completion",
    href: "/certifications/WebDev.pdf",
    preview: webdevPreview,
  },
];

function selectCertifications(ids: readonly string[]): Certification[] {
  return ids.map(id => {
    const certificate = certifications.find(cert => cert.id === id);
    if (!certificate) throw new Error(`Unknown certificate identifier: ${id}`);
    return certificate;
  });
}

// Preserve the landing list while the dedicated page exposes the full dataset.
export const landingCertifications = selectCertifications([
  "fortinet-ns1",
  "nptel-introduction-to-iot",
  "aws-cloud-practitioner-essentials",
  "nptel-computer-networks",
]);

export const breakCertifications = selectCertifications([
  "aws-cloud-practitioner-essentials",
  "nptel-computer-networks",
  "fortinet-ns1",
]);
