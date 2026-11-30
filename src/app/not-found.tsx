import type { Metadata } from "next";
import Link from "next/link";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Page not found",
};

/** Root 404: rendered for `notFound()` and for every unmatched URL. Next adds `noindex` automatically. */
export default function NotFound() {
  return (
    <main id="main" className={styles.page}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.numberWrap} aria-hidden="true">
          <span className={styles.plate} />
          <p className={`display misreg ${styles.number}`}>404</p>
          <span className={`label ${styles.sticker}`}>Misprint</span>
        </div>

        <h1 className={`display misreg ${styles.title}`}>Page not found</h1>

        <p className={styles.body}>
          This page was never printed. It may have moved, or the address has a typo.
        </p>

        <Link href="/" className={`label ink-press ${styles.link}`}>
          <span aria-hidden="true">←</span> Back to the homepage
        </Link>
      </div>
    </main>
  );
}
