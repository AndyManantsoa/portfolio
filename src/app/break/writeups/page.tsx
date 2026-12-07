import type { Metadata } from "next";
import { SecurityWorkRows } from "@/components/break/SecurityWork";
import { getAllWriteups } from "@/data/writeups";
import styles from "@/components/portfolio/Portfolio.module.css";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("Security Write-ups - BREAK | Andy Manantsoa", "Security learning overviews and documented practice in controlled environments.", "/break/writeups");
export default function WriteupsPage() {
  return <div className={`${styles.page} ${styles.break}`}><header className={styles.hero}><div className={styles.container}><p className={styles.eyebrow}>BREAK / WRITEUPS</p><h1 className={styles.heading}>Security learning notes.</h1><p className={styles.description}>Overviews and documented practice from controlled learning environments.</p></div></header><section className={styles.section}><div className={styles.container}><SecurityWorkRows entries={getAllWriteups()} /></div></section></div>;
}
