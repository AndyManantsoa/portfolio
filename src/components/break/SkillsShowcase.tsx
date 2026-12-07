"use client";

import { Reveal } from "@/components/portfolio/Reveal";
import { SkillsPanel } from "@/components/portfolio/SkillsPanel";
import { getSkillSections } from "@/components/portfolio/skillSections";
import { securitySkillCategories } from "@/data/skills";
import styles from "@/components/portfolio/Portfolio.module.css";

const skillSections = getSkillSections(securitySkillCategories);

export function SkillsShowcase() {
  return (
    <section className={styles.section} id="skills">
      <div className={styles.container}>
        <header className={styles.header}>
          <Reveal delay={0}><p className={styles.eyebrow}>BREAK / SKILLS</p></Reveal>
          <Reveal delay={0.1}><h2 className={styles.heading}>The security toolkit.</h2></Reveal>
          <Reveal delay={0.2}><p className={styles.description}>The techniques and tools I study and practice through web security research and labs.</p></Reveal>
        </header>
        <SkillsPanel sections={skillSections} />
      </div>
    </section>
  );
}
