import { Fragment } from "react";
import { RichText } from "@/components/ui/RichText";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { sectionCopy, skills } from "@/content/profile";
import styles from "./Skills.module.css";

/** Items up to this length stay on one line; longer ones may wrap inside themselves at narrow widths. */
const KEEP_TOGETHER_MAX = 24;

/**
 * The toolkit as a type-specimen index: one ruled row per group, items set as running text.
 * Each row prints itself on scroll (CSS keyed on data-ink): the rule draws, the title and count
 * sticker land, then the items fade in one after another.
 */
export function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeader
          kicker={sectionCopy.skillsKicker}
          title={sectionCopy.skillsTitle}
          titleId="skills-title"
        />

        <ul className={styles.index}>
          {skills.map((group) => (
            <li key={group.title} className={styles.row} data-ink="row">
              <div className={styles.head}>
                <h3 className={styles.title}>{group.title}</h3>
                <span className={`label ${styles.count}`} aria-hidden="true">
                  {group.items.length}
                </span>
              </div>
              <ul className={styles.items} aria-label={group.title}>
                {group.items.map((item, itemIndex) => (
                  <Fragment key={item}>
                    {/* A real space between items gives the line a break opportunity after each slash. */}
                    {itemIndex > 0 ? " " : null}
                    <li
                      className={
                        item.length <= KEEP_TOGETHER_MAX ? `${styles.item} ${styles.keep}` : styles.item
                      }
                    >
                      <RichText
                        line={{ text: item, emphasis: group.highlights?.includes(item) ? [item] : [] }}
                      />
                    </li>
                  </Fragment>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
