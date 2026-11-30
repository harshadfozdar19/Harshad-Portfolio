import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import styles from "./ui.module.css";

interface SectionHeaderProps {
  /** Small expanded-caps line above the title, e.g. "Selected projects". */
  kicker: string;
  /** Condensed poster title (rendered as the section's h2). */
  title: ReactNode;
  intro?: ReactNode;
  /** id for the h2, referenced by the section's aria-labelledby. */
  titleId: string;
}

/** Kicker on a yellow tab, a misregistered condensed title and an optional intro paragraph. */
export function SectionHeader({ kicker, title, intro, titleId }: SectionHeaderProps) {
  return (
    <header className={styles.header}>
      <Reveal>
        <p className={`label ${styles.kicker}`}>{kicker}</p>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 id={titleId} className={`display misreg ${styles.title}`} data-ink="register">
          {title}
        </h2>
      </Reveal>
      {intro ? (
        <Reveal delay={0.1}>
          <p className={styles.intro}>{intro}</p>
        </Reveal>
      ) : null}
    </header>
  );
}
