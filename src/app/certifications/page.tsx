import { CertificationShowcase } from "@/components/certifications/CertificationShowcase";
import styles from "@/components/portfolio/Portfolio.module.css";
import { certifications } from "@/data/certifications";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Certifications | Andy Manantsoa",
  "Explore Andy Manantsoa's course certificates in cloud, networking, IoT, security, and web development.",
  "/certifications",
);

export default function CertificationsPage() {
  return (
    <div className={`${styles.page} ${styles.break} pt-28`}>
      <CertificationShowcase
        certifications={certifications}
        eyebrow="CERTIFICATIONS"
        description="Learning across cloud, networking, IoT, security, and web development. Select a credential to take a closer look."
        headingLevel={1}
      />
    </div>
  );
}
