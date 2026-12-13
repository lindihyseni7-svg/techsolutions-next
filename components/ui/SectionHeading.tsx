import type { ReactNode } from "react";
import { ScrambleText } from "./ScrambleText";
import { SplitText } from "./SplitText";
import styles from "./SectionHeading.module.css";

type SectionHeadingProps = {
  index: string;
  label: string;
  lines: (string | { text: string; className?: string })[];
  intro?: ReactNode;
  tone?: "light" | "dark";
  id?: string;
};

export function SectionHeading({ index, label, lines, intro, tone = "light", id }: SectionHeadingProps) {
  return (
    <header className={`${styles.heading} ${tone === "dark" ? styles.dark : ""}`}>
      <p className={`mono ${styles.label}`}>
        <span className={styles.index}>{index}</span>
        <span className={styles.rule} aria-hidden="true" />
        <ScrambleText text={label} />
      </p>
      <SplitText as="h2" id={id} lines={lines} className={styles.title} />
      {intro ? <div className={styles.intro}>{intro}</div> : null}
    </header>
  );
}
