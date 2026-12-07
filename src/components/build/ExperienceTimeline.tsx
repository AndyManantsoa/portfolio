import Link from "next/link";
import { Reveal } from "@/components/portfolio/Reveal";
import type { Experience } from "@/data/experience";
import styles from "@/components/portfolio/Portfolio.module.css";

export function ExperienceTimeline({ experiences }: { experiences: Experience[] }) {
  return (
    <section className={styles.section} id="experience">
      <div className={styles.container}>
        <Reveal><header className={styles.header}>
          <p className={styles.eyebrow}>BUILD / EXPERIENCE</p>
          <h2 className={styles.heading}>Professional experience.</h2>
        </header></Reveal>
        {experiences.map(exp => <Reveal key={exp.id}>
          <article className={styles.editorialSection} id={exp.id}>
            <p className={styles.eyebrow}>{exp.period}</p>
            <div>
              <h3 className={styles.panelTitle}>{exp.role}</h3>
              <p className={styles.description}>{exp.organization}<br />{exp.location}</p>
              <ul className={styles.documentList}>{exp.responsibilities.map(item => <li key={item}>{item}</li>)}</ul>
              <Link href={`/build/project/${exp.projectSlug}`} className={styles.link}>View Dynamic Order of Payment →</Link>
            </div>
          </article>
        </Reveal>)}
      </div>
    </section>
  );
}
