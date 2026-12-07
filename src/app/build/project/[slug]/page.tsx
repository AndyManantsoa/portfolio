import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, projectStatusLabels } from "@/data/projects";
import { experiences } from "@/data/experience";
import { pageMetadata } from "@/lib/metadata";
import styles from "@/components/portfolio/Portfolio.module.css";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find(p => p.slug === slug);
  if (!project) notFound();
  return pageMetadata(`${project.title} - BUILD`, project.description, `/build/project/${slug}`);
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find(p => p.slug === slug);
  if (!project) notFound();
  const experience = experiences.find(entry => entry.id === project.experienceId);
  const sections = [
    { label: "OVERVIEW", content: project.description },
    { label: "ORGANIZATION", content: project.organization },
    { label: "ROLE", content: project.role },
    { label: "KEY FEATURES", content: project.keyFeatures },
    ...(project.components ?? []).map(component => ({ label: component.title, content: component.features })),
    { label: "STACK", content: project.technologies.length ? project.technologies.join(" / ") : undefined },
    { label: "PROJECT NOTES", content: project.notes },
  ];

  return (
    <article className={`${styles.page} ${styles.document}`}>
      <div className={styles.documentInner}>
        <Link href="/build/projects" className={styles.link}>← All projects</Link>
        <header className={styles.documentHeader}>
          <p className={styles.eyebrow}>BUILD / {project.category}{project.year ? ` · ${project.year}` : ""}</p>
          <h1 className={styles.documentTitle}>{project.title}</h1>
          <p className={styles.description}>{projectStatusLabels[project.status]}</p>
        </header>
        {sections.filter(section => Array.isArray(section.content) ? section.content.length > 0 : Boolean(section.content)).map(section => (
          <section key={section.label} className={styles.editorialSection}>
            <h2 className={styles.eyebrow}>{section.label}</h2>
            {Array.isArray(section.content)
              ? <ul className={styles.documentList}>{section.content.map(item => <li key={item}>{item}</li>)}</ul>
              : <p className={styles.description}>{section.content}</p>}
          </section>
        ))}
        {experience && <section className={styles.editorialSection}>
          <h2 className={styles.eyebrow}>EXPERIENCE</h2>
          <div>
            <p className={styles.description}>{experience.role}<br />{experience.period} · {experience.location}</p>
            <Link href={`/build#${experience.id}`} className={styles.link}>View professional experience →</Link>
          </div>
        </section>}
        {project.image && <section className={styles.editorialSection}>
          <h2 className={styles.eyebrow}>SCREENSHOTS</h2>
          <figure className={styles.documentFigure}>
            <Image src={project.image} alt={`${project.title} website screenshot`} sizes="(min-width: 1024px) 700px, 100vw" />
          </figure>
        </section>}
        {project.demo && project.demo !== "#" && <section className={styles.editorialSection}>
          <h2 className={styles.eyebrow}>LIVE SITE</h2>
          <a className={styles.link} href={project.demo} target="_blank" rel="noopener noreferrer">Visit website ↗</a>
        </section>}
      </div>
    </article>
  );
}
