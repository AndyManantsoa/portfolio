export interface Certification {
  id: string;
  title: string;
  issuer: string;
  category: string;
  year?: number;
  href?: string;
  preview?: string;
  previewWidth?: number;
  previewHeight?: number;
  distinction?: string;
  score?: string;
  onlineAssignments?: string;
  proctoredExam?: string;
  duration?: string;
  date?: string;
}

// Add Fortinet certificate URLs when available; no issue dates are assumed.
export const certifications: Certification[] = [
  {
    id: "fortinet-ns1",
    title: "Fortinet NS1",
    issuer: "Fortinet",
    category: "Security",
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
    preview: "/certifications/nptel-iot-preview.png",
    previewWidth: 1683,
    previewHeight: 1190,
  },
  {
    id: "aws-cloud-practitioner-essentials",
    title: "AWS Cloud Practitioner Essentials",
    issuer: "AWS",
    category: "Cloud · Course completion",
    href: "/certifications/AWS-Certificate.pdf",
    preview: "/certifications/aws-preview.png",
    previewWidth: 792,
    previewHeight: 612,
  },
  {
    id: "nptel-computer-networks",
    title: "Computer Networks And Internet Protocol",
    issuer: "NPTEL",
    category: "Networking · Coursework",
    href: "/certifications/Computer%20Networks%20And%20Internet%20Protocol.pdf",
    preview: "/certifications/nptel-preview.png",
    previewWidth: 2552,
    previewHeight: 1829,
  },
];

// Keep the landing page's full credential list unchanged.
export const breakCertifications = certifications
  .filter(cert => ["fortinet-ns1", "nptel-computer-networks"].includes(cert.id))
  .map(cert => ({
    ...cert,
    category: cert.id === "nptel-computer-networks"
      ? "Networking · Course completion certificate"
      : "Security · Certificate not supplied",
  }));
