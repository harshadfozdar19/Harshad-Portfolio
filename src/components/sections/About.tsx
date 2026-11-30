import { Reveal } from "@/components/ui/Reveal";
import { RichText } from "@/components/ui/RichText";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { education, profile, sectionCopy } from "@/content/profile";
import styles from "./About.module.css";

/** Summary paragraphs beside a printed "spec sheet" of facts and education. */
export function About() {
  const [lead, ...rest] = profile.summary;
  const { current } = profile;

  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <SectionHeader
          kicker={sectionCopy.aboutKicker}
          title={sectionCopy.aboutTitle}
          titleId="about-title"
        />

        <div className={styles.grid}>
          <div className={styles.copy}>
            {lead ? (
              <Reveal as="p" className={styles.lead}>
                <RichText line={lead} />
              </Reveal>
            ) : null}
            {rest.map((paragraph, index) => (
              <Reveal as="p" key={paragraph.text} className={styles.body} delay={0.06 * (index + 1)}>
                <RichText line={paragraph} />
              </Reveal>
            ))}
          </div>

          <Reveal className={styles.sheet} delay={0.1} data-ink="plate">
            <span className={styles.dots} aria-hidden="true" />
            <div className={styles.card}>
              <div className={styles.cardHead}>
                <p className={`label ${styles.cardName}`}>{profile.name}</p>
                <span className={styles.marks} aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
              </div>

              <dl className={styles.facts}>
                <div className={styles.fact}>
                  <dt className="label">Based in</dt>
                  <dd>{profile.location}</dd>
                </div>
                <div className={styles.fact}>
                  <dt className="label">Currently</dt>
                  <dd>
                    {current.title} <span className={styles.at}>@ {current.company}</span>
                  </dd>
                </div>
                <div className={styles.fact}>
                  <dt className="label">Open to</dt>
                  <dd>
                    <ul className={styles.openTo}>
                      {profile.openTo.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
                <div className={styles.fact}>
                  <dt className="label">Work modes</dt>
                  <dd>{profile.workModes}</dd>
                </div>
              </dl>

              <div className={styles.edu}>
                <h3 className={styles.eduTitle}>Education</h3>
                <p className={styles.school}>{education.school}</p>
                <p className={styles.degree}>{education.degree}</p>
                <div className={styles.eduMeta}>
                  <span className="label">{education.period}</span>
                  <span className="label">{education.location}</span>
                  <span className={`label ${styles.grade}`} data-ink="press">
                    {education.grade}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
