import type { Metadata } from "next";
import { CertificationShowcase } from "@/components/certifications/CertificationShowcase";
import styles from "@/components/portfolio/Portfolio.module.css";
import { BreakHero } from "@/components/break/BreakHero";
import { SkillsShowcase } from "@/components/break/SkillsShowcase";

import { SecurityWork } from "@/components/break/SecurityWork";
import { breakCertifications } from "@/data/certifications";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("BREAK - Cybersecurity | Andy Manantsoa", "Security toolkit, cloud, networking and cybersecurity learning, and controlled WebGoat penetration testing practice.", "/break");

export default function BreakPage() {
  return (
    <div className={`${styles.page} ${styles.break}`}>
      <BreakHero />
      <SkillsShowcase />
      <CertificationShowcase certifications={breakCertifications} showAllLink />
      <SecurityWork />
    </div>
  );
}
