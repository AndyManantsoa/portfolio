import { Reveal } from "@/components/portfolio/Reveal";
import Link from "next/link";
import { getAllWriteups, type Writeup } from "@/data/writeups";
import styles from "@/components/portfolio/Portfolio.module.css";

export function SecurityWorkRows({
  entries = getAllWriteups(),
}: {
  entries?: Writeup[];
}) {
  return (
    <div>
      {entries.filter(entry => entry.published).map((entry, index) => (
        <Reveal key={entry.slug}>
          <article className={styles.workRow}>
            <span className={styles.eyebrow}>
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <p className={styles.eyebrow}>
                {entry.category} · {entry.status}
              </p>
              <h3>
                <Link href={`/break/writeups/${entry.slug}`}>
                  {entry.title}
                </Link>
              </h3>
              <p className={styles.description}>{entry.description}</p>
              <ul className={styles.workTopics}>
                {entry.tags.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className={styles.workTools}>{entry.tools.join(" / ")}</p>
              <Link
                className={styles.link}
                href={`/break/writeups/${entry.slug}`}
              >
                {entry.status === "Lab outline"
                  ? "View lab outline"
                  : entry.status === "Hands-on practice" ? "View overview" : "View writeup"}{" "}
                →
              </Link>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

export function SecurityWork() {
  return (
    <section className={styles.section} id="work">
      <div className={styles.container}>
        <Reveal>
          <header className={styles.header}>
            <p className={styles.eyebrow}>BREAK / WORK</p>
            <h2 className={styles.heading}>Selected security work.</h2>
            <p className={styles.description}>
              Practical security learning in controlled environments.
            </p>
          </header>
        </Reveal>
        <SecurityWorkRows />
        <Reveal><div className={styles.tooling}><Link href="/break/writeups" className={styles.link}>View all security write-ups →</Link></div></Reveal>
      </div>
    </section>
  );
}
