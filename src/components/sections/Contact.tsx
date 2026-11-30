import { CopyEmail } from "@/components/ui/CopyEmail";
import { Reveal } from "@/components/ui/Reveal";
import { profile, sectionCopy } from "@/content/profile";
import styles from "./Contact.module.css";

function NewTab() {
  return <span className="visually-hidden"> (opens in a new tab)</span>;
}

/** The address, with a break opportunity after "@" so it folds cleanly on small screens. */
function EmailText({ email }: { email: string }) {
  const at = email.indexOf("@");
  if (at === -1) return <>{email}</>;
  return (
    <>
      {email.slice(0, at)}
      <wbr />
      {email.slice(at)}
    </>
  );
}

/** Contact: a full-bleed yellow band with the address printed huge and the ways to get in touch. */
export function Contact() {
  return (
    <section id="contact" className={`section ${styles.band}`} aria-labelledby="contact-title">
      <span className={styles.dotsTop} aria-hidden="true" />
      <span className={styles.blob} aria-hidden="true" />
      <span className={styles.blobDots} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        <header className={styles.header}>
          <Reveal>
            <p className={`label ${styles.kicker}`}>{sectionCopy.contactKicker}</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="contact-title" className={`display misreg ${styles.title}`} data-ink="register">
              {sectionCopy.contactTitle}
            </h2>
          </Reveal>
        </header>

        <Reveal as="p" delay={0.1} className={styles.lead}>
          {sectionCopy.contactLead}
        </Reveal>

        <Reveal delay={0.15}>
          <a href={`mailto:${profile.email}`} className={`display misreg ${styles.email}`}>
            <span className="visually-hidden">Email </span>
            <EmailText email={profile.email} />
          </a>
        </Reveal>

        <Reveal delay={0.2}>
          <ul className={styles.actions}>
            <li>
              <CopyEmail
                email={profile.email}
                className={`label ink-press ${styles.button} ${styles.primary}`}
              />
            </li>
            <li>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={`label ink-press ${styles.button}`}
              >
                LinkedIn <span aria-hidden="true">↗</span>
                <NewTab />
              </a>
            </li>
            <li>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`label ink-press ${styles.button}`}
              >
                GitHub <span aria-hidden="true">↗</span>
                <NewTab />
              </a>
            </li>
            {profile.resume ? (
              <li>
                <a
                  href={profile.resume}
                  download="Harshad_Fozdar_Resume.pdf"
                  className={`label ink-press ${styles.button}`}
                >
                  Download résumé (PDF) <span aria-hidden="true">↓</span>
                </a>
              </li>
            ) : null}
          </ul>
        </Reveal>

        <Reveal delay={0.25}>
          <dl className={styles.facts} data-ink="plate">
            <div className={styles.fact}>
              <dt className="label">Based in</dt>
              <dd>{profile.location}</dd>
            </div>
            <div className={styles.fact}>
              <dt className="label">Work modes</dt>
              <dd>{profile.workModes}</dd>
            </div>
            <div className={styles.fact}>
              <dt className="label">Open to</dt>
              <dd>{profile.openTo.join(" · ")}</dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
