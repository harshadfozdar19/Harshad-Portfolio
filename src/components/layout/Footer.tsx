import { profile, sectionCopy } from "@/content/profile";
import styles from "./Footer.module.css";

const external = [
  { label: "LinkedIn", href: profile.linkedin },
  { label: "GitHub", href: profile.github },
].filter((link) => link.href);

/** Violet sign-off band: a pink name wordmark, contact links, colophon and back-to-top. */
export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={`display ${styles.wordmark}`} aria-hidden="true" data-ink="register">
          {profile.name}
        </p>

        <div className={styles.row}>
          <ul className={styles.links} aria-label="Contact links">
            <li>
              <a href={`mailto:${profile.email}`} className={styles.link}>
                <span className={styles.linkText}>{profile.email}</span>
              </a>
            </li>
            {external.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noopener noreferrer" className={styles.link}>
                  <span className={styles.linkText}>{link.label}</span> <span aria-hidden="true">↗</span>
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>

          <a className={styles.top} href="#main">
            <span className={styles.linkText}>Back to top</span>{" "}
            <span className={styles.arrow} aria-hidden="true">
              ↑
            </span>
          </a>
        </div>

        <div className={styles.colophon}>
          <p>
            © {profile.year} {profile.name}
          </p>
          <p>{sectionCopy.footerTagline}</p>
          <p>{sectionCopy.colophon}</p>
        </div>
      </div>
    </footer>
  );
}
