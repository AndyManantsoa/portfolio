import Link from "next/link";
import { notFound } from "next/navigation";
import { getWriteupBySlug, getAllWriteups } from "@/data/writeups";
import { pageMetadata } from "@/lib/metadata";
import styles from "@/components/portfolio/Portfolio.module.css";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const writeup = getWriteupBySlug(slug);
  if (!writeup) notFound();
  return pageMetadata(`${writeup.title} - BREAK`, writeup.description, `/break/writeups/${slug}`);
}

export function generateStaticParams() {
  return getAllWriteups().map(({ slug }) => ({ slug }));
}

export default async function WriteupPage({ params }: { params: Promise<{ slug: string }> }) {
  const writeup = getWriteupBySlug((await params).slug);
  if (!writeup) notFound();
  const sections = [
    { label: "TARGET", content: writeup.target },
    { label: "SCOPE", content: writeup.scope },
    { label: "OBJECTIVE", content: writeup.objective },
    { label: "METHODOLOGY", content: writeup.methodology },
    { label: "FINDINGS", content: writeup.findings },
    { label: "IMPACT", content: writeup.impact },
    { label: "REPRODUCTION", content: writeup.reproduction },
    { label: "REMEDIATION", content: writeup.remediation },
    { label: "TOOLS", content: writeup.tools.join(" / ") },
  ];

  return <article className={`${styles.page} ${styles.break} ${styles.document}`}><div className={styles.documentInner}>
    <Link href="/break/writeups" className={styles.link}>← All writeups</Link>
    <header className={styles.documentHeader}>
      <p className={styles.eyebrow}>{writeup.category} / {writeup.status}</p>
      <h1 className={styles.documentTitle}>{writeup.title}</h1>
      <p className={styles.description}>{writeup.description}</p>
    </header>
    {sections.filter(section => Array.isArray(section.content) ? section.content.length > 0 : Boolean(section.content)).map(section => (
      <section className={styles.editorialSection} key={section.label}>
        <h2 className={styles.eyebrow}>{section.label}</h2>
        {Array.isArray(section.content)
          ? <ol className={section.label === "METHODOLOGY" ? styles.methodology : styles.documentList}>{section.content.map(item => <li key={item}>{item}</li>)}</ol>
          : <p className={styles.description}>{section.content}</p>}
      </section>
    ))}
  </div></article>;
}
