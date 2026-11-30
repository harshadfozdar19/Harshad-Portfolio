import { RichText } from "@/components/ui/RichText";
import { profile, sectionCopy, stats } from "@/content/profile";
import { PortraitPrint } from "./hero/PortraitPrint";
import styles from "./Hero.module.css";

const RESUME_FILENAME = `${profile.firstName}_${profile.lastName}_Resume.pdf`;
const initials = `${profile.firstName.charAt(0)}${profile.lastName.charAt(0)}`;
const [lead] = stats;

/** Poster hero: the page's h1 (name + role), the halftone portrait, the pitch and the main CTAs. */
export function Hero() {
  const { current } = profile;

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.dots} aria-hidden="true" />

      <div className={`container ${styles.grid}`}>
        <p className={styles.current}>
          <span className={styles.dot} aria-hidden="true" />
          <span>
            {current.title} @ {current.company} · since {current.since}
          </span>
        </p>

        <div className={styles.nameWrap}>
          <h1 id="hero-title" className={styles.title}>
            <span className={`display misreg ${styles.name}`}>
              <span className={styles.line}>{profile.firstName}</span>{" "}
              <span className={styles.line}>{profile.lastName}</span>
            </span>{" "}
            <span className={styles.role}>{profile.role}</span>
          </h1>
        </div>

        <div className={styles.portraitArea}>
          <PortraitPrint
            print={profile.photoPrint || undefined}
            photo={profile.photo || undefined}
            alt={`Portrait of ${profile.name}`}
            initials={initials}
          >
            {lead ? (
              <p className={styles.sticker}>
                <span className={`display ${styles.stickerValue}`}>{lead.value}</span>
                <span className={styles.stickerLabel}>{sectionCopy.heroStickerLabel}</span>
                <span className={styles.stickerNote}>{sectionCopy.heroStickerNote}</span>
              </p>
            ) : null}
          </PortraitPrint>
        </div>

        <div className={styles.text}>
          <p className={styles.pitch}>
            <RichText line={profile.pitch} />
          </p>

          <div className={styles.side}>
            <div className={styles.actions}>
              <a href="#projects" className={`ink-press ${styles.primary}`}>
                See my projects <span aria-hidden="true">→</span>
              </a>
              {profile.resume ? (
                <a
                  href={profile.resume}
                  download={RESUME_FILENAME}
                  className={`ink-press ${styles.secondary}`}
                >
                  Download résumé <span aria-hidden="true">↓</span>
                </a>
              ) : null}
            </div>
            <a href={`mailto:${profile.email}`} className={styles.email}>
              {profile.email}
            </a>
            <p className={styles.meta}>
              {profile.location} · {profile.workModes}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
