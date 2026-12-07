"use client";

import { Reveal } from "@/components/portfolio/Reveal";
import { SkillsPanel } from "@/components/portfolio/SkillsPanel";
import { getSkillIcon, getSkillSections } from "@/components/portfolio/skillSections";
import { skillsCategories, getSkillsByCategory } from "@/data/skills";
import styles from "@/components/portfolio/Portfolio.module.css";

const skillSections = getSkillSections(skillsCategories);
const tooling = getSkillsByCategory("Development Tools");

export function SkillsShowcase() {
  return (
    <section className={styles.section} id="skills">
      <div className={styles.container}>
        <header className={styles.header}>
          <Reveal delay={0}><p className={styles.eyebrow}>BUILD / SKILLS</p></Reveal>
          <Reveal delay={0.1}><h2 className={styles.heading}>The development toolkit.</h2></Reveal>
          <Reveal delay={0.2}><p className={styles.description}>Languages, frameworks, and tools I use to turn ideas into working applications.</p></Reveal>
        </header>
        <SkillsPanel sections={skillSections} />
        <Reveal><div className={styles.tooling}>
          <h3 className={styles.panelTitle}>Developer tools</h3>
          <div className={styles.tags}>
            {tooling.map(({ name }) => <span key={name} className={styles.tag}>{getSkillIcon(name)}{name}</span>)}
          </div>
        </div></Reveal>
      </div>
    </section>
  );
}
