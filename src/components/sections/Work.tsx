import { Chips } from "@/components/ui/Chips";
import { Reveal } from "@/components/ui/Reveal";
import { RichText } from "@/components/ui/RichText";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { experience, sectionCopy } from "@/content/profile";
import type { Experience } from "@/content/types";
import styles from "./Work.module.css";

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function Job({ job }: { job: Experience }) {
  const titleId = `work-${slugify(job.companyShort)}`;

  return (
    <article className={styles.job} aria-labelledby={titleId}>
      <div className={styles.meta}>
        <Reveal>
          <h3 id={titleId} className={`display misreg ${styles.company}`}>
            {job.companyShort}
          </h3>
          {job.company !== job.companyShort ? <p className={`label ${styles.legal}`}>{job.company}</p> : null}
          <p className={styles.role}>{job.role}</p>
          <p className={styles.location}>{job.location}</p>
        </Reveal>

        <div className={styles.dates}>
          <p className={`label ${styles.sticker}`} data-ink="press">
            <time dateTime={job.startIso}>{job.start}</time>
            {" – "}
            {job.endIso ? <time dateTime={job.endIso}>{job.end}</time> : job.end}
          </p>
          {job.current ? <span className={`label ${styles.current}`}>Current</span> : null}
        </div>
      </div>

      <div className={styles.body}>
        <Reveal as="p" className={styles.summary} delay={0.05}>
          <RichText line={job.summary} />
        </Reveal>

        <ol className={styles.points}>
          {job.points.map((point, index) => (
            <Reveal as="li" key={point.text} className={styles.point} delay={Math.min(index * 0.08, 0.32)}>
              <span className={styles.num} aria-hidden="true" data-ink="stamp">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className={styles.pointText}>
                <RichText line={point} />
              </p>
            </Reveal>
          ))}
        </ol>

        <Reveal className={styles.stack}>
          <p className={`label ${styles.stackLabel}`} aria-hidden="true">
            Stack
          </p>
          <Chips items={job.stack} label={`Tech stack at ${job.companyShort}`} />
        </Reveal>
      </div>
    </article>
  );
}

/** Work experience: a sticky masthead per company beside its numbered achievements. */
export function Work() {
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="container">
        <SectionHeader kicker={sectionCopy.workKicker} title={sectionCopy.workTitle} titleId="work-title" />

        <div className={styles.jobs}>
          {experience.map((job) => (
            <Job key={`${job.company}-${job.startIso}`} job={job} />
          ))}
        </div>
      </div>
    </section>
  );
}
