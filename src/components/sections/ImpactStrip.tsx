import type { CSSProperties } from "react";
import { stats } from "@/content/profile";
import { CountUpGrid } from "./impact/CountUpGrid";
import styles from "./ImpactStrip.module.css";

/** Values longer than this ("~100 → ~5") print smaller so every cell keeps one line. */
const LONG_VALUE = 7;

/** Full-bleed pink band of headline numbers directly under the hero. Not a page section. */
export function ImpactStrip() {
  return (
    <section className={styles.strip} aria-label="Highlights">
      <div className={styles.dots} aria-hidden="true" />
      <div className="container">
        <CountUpGrid className={styles.grid}>
          {stats.map((stat, index) => (
            <div key={stat.label} className={styles.stat} style={{ "--i": index } as CSSProperties}>
              <dt className={styles.statLabel}>{stat.label}</dt>
              <dd
                className={`display ${styles.value}`}
                data-long={stat.value.length > LONG_VALUE ? "" : undefined}
                data-count=""
              >
                {stat.value}
              </dd>
            </div>
          ))}
        </CountUpGrid>
      </div>
    </section>
  );
}
