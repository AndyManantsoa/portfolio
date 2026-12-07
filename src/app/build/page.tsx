import type { Metadata } from "next";
import styles from "@/components/portfolio/Portfolio.module.css";
import { BuildHero } from "@/components/build/BuildHero";
import ProjectShowcase from "@/components/build/ProjectShowcase";
import { SkillsShowcase } from "@/components/build/SkillsShowcase";
import { ExperienceTimeline } from "@/components/build/ExperienceTimeline";
import { experiences } from "@/data/experience";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("BUILD - Projects & Experience | Andy Manantsoa", "Featured software projects, development toolkit, and professional experience at Fédération Malagasy de Football.", "/build");

export default function BuildPage() {
  return (
    <div className={styles.page}>
      <BuildHero />
      {/* Featured Projects */}
      <ProjectShowcase />
      <ExperienceTimeline experiences={experiences} />
      {/* Skills Showcase */}
      <SkillsShowcase />
    </div>
  );
}
