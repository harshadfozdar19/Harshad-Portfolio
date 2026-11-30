import { Chips } from "@/components/ui/Chips";
import { Reveal } from "@/components/ui/Reveal";
import { RichText } from "@/components/ui/RichText";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { profile, projects, sectionCopy } from "@/content/profile";
import type { Comparison, Project } from "@/content/types";
import { GrowBar } from "./projects/GrowBar";
import styles from "./Projects.module.css";

/** The "after" bar never shrinks below this, so tiny ratios stay visible. */
const MIN_AFTER = 0.1;

function OrgMeta({ project }: { project: Project }) {
  return (
    <p className={styles.meta}>
      <span className={`label ${styles.org}`} data-org={project.org === "Frautect" ? "work" : "personal"}>
        {project.org}
      </span>
      <span className={`label ${styles.period}`}>{project.period}</span>
    </p>
  );
}

function Sticker({ project, className }: { project: Project; className?: string }) {
  return (
    <p className={`${styles.sticker} ${className ?? ""}`} data-ink="press">
      <span className={styles.stickerValue}>{project.metric.value}</span>
      <span className={styles.stickerLabel}>{project.metric.label}</span>
    </p>
  );
}

function Points({ project }: { project: Project }) {
  return (
    <ul className={styles.points}>
      {project.points.map((point) => (
        <li key={point.text} className={styles.point}>
          <RichText line={point} />
        </li>
      ))}
    </ul>
  );
}

/** Before → after rows: real text values, with decorative bars that grow on reveal. */
function ComparisonChart({ rows }: { rows: readonly Comparison[] }) {
  return (
    <dl className={styles.compare}>
      {rows.map((row, index) => (
        <div key={row.label} className={styles.compareRow}>
          <dt className={`label ${styles.compareLabel}`}>{row.label}</dt>
          <dd className={styles.compareBars}>
            <span className={styles.barLine}>
              <span className={styles.barHead}>
                <span className={`label ${styles.barTag}`}>Before</span>
                <span className={styles.beforeValue} data-ink="value">
                  {row.before}
                </span>
              </span>
              <span className={styles.track}>
                <GrowBar className={styles.beforeBar} fraction={1} delay={0.1 + index * 0.2} />
              </span>
            </span>
            <span className={styles.barLine}>
              <span className={styles.barHead}>
                <span className={`label ${styles.barTag}`}>After</span>
                <span className={styles.afterValue} data-ink="value">
                  {row.after}
                </span>
              </span>
              <span className={styles.track}>
                <GrowBar
                  className={styles.afterBar}
                  fraction={Math.max(row.ratio, MIN_AFTER)}
                  delay={0.85 + index * 0.2}
                  snap
                />
              </span>
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

function FeaturedProject({ project }: { project: Project }) {
  const titleId = `${project.slug}-title`;

  return (
    <Reveal
      as="article"
      id={project.slug}
      className={styles.featured}
      aria-labelledby={titleId}
      data-ink="plate"
    >
      <div className={styles.featuredHead}>
        <OrgMeta project={project} />
        <h3 id={titleId} className={`display misreg ${styles.featuredTitle}`}>
          {project.title}
        </h3>
      </div>

      <Sticker project={project} className={styles.featuredSticker} />

      <div className={styles.featuredBody}>
        <div className={styles.featuredStory}>
          <p className={`label ${styles.contextLabel}`}>Context</p>
          <p className={styles.featuredContext}>
            <RichText line={project.context} />
          </p>
          <Points project={project} />
        </div>

        {project.comparison?.length ? (
          <div className={styles.featuredChart}>
            <ComparisonChart rows={project.comparison} />
          </div>
        ) : null}
      </div>

      <div className={styles.stack}>
        <p className={`label ${styles.stackLabel}`} aria-hidden="true">
          Stack
        </p>
        <Chips items={project.stack} label="Tech stack" />
      </div>
    </Reveal>
  );
}

function ProjectPrint({ project, index }: { project: Project; index: number }) {
  const titleId = `${project.slug}-title`;

  return (
    <Reveal
      as="article"
      id={project.slug}
      className={styles.card}
      aria-labelledby={titleId}
      data-ink="rule"
      delay={Math.min((index % 2) * 0.12, 0.24)}
    >
      <div className={styles.cardHead}>
        <div className={styles.cardTitleBlock}>
          <OrgMeta project={project} />
          <h3 id={titleId} className={`display ${styles.cardTitle}`}>
            {project.title}
          </h3>
        </div>
        <Sticker project={project} className={styles.cardSticker} />
      </div>

      <p className={styles.context}>
        <RichText line={project.context} />
      </p>

      <Points project={project} />

      <div className={styles.stack}>
        <Chips items={project.stack} label="Tech stack" />
      </div>
    </Reveal>
  );
}

const RESUME_FILENAME = `${profile.firstName}_${profile.lastName}_Resume.pdf`;

/** Closes an odd-numbered grid with a pink call-to-action print, so the spread never ends on a gap. */
function MorePrint() {
  return (
    <Reveal
      className={styles.more}
      delay={0.12}
      data-ink="plate"
      initial={{ opacity: 0, x: 48, rotate: 2 }}
      whileInView={{ opacity: 1, x: 0, rotate: 0 }}
    >
      <p className={`display ${styles.moreTitle}`}>{sectionCopy.projectsMoreTitle}</p>
      <p className={styles.moreBody}>{sectionCopy.projectsMoreBody}</p>
      <div className={styles.moreActions}>
        {profile.resume ? (
          <a href={profile.resume} download={RESUME_FILENAME} className={`ink-press ${styles.morePrimary}`}>
            Download résumé <span aria-hidden="true">↓</span>
          </a>
        ) : null}
        <a href="#contact" className={`ink-press ${styles.moreSecondary}`}>
          Get in touch <span aria-hidden="true">→</span>
        </a>
      </div>
    </Reveal>
  );
}

/** Projects: one featured poster print, then the rest pasted up as a staggered two-column zine spread. */
export function Projects() {
  const featured = projects.find((project) => project.featured);
  const others = projects.filter((project) => project !== featured);

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeader
          kicker={sectionCopy.projectsKicker}
          title={sectionCopy.projectsTitle}
          intro={sectionCopy.projectsIntro}
          titleId="projects-title"
        />

        {featured ? <FeaturedProject project={featured} /> : null}

        <div className={styles.grid}>
          {others.map((project, index) => (
            <ProjectPrint key={project.slug} project={project} index={index} />
          ))}
          {others.length % 2 === 1 ? <MorePrint /> : null}
        </div>
      </div>
    </section>
  );
}
