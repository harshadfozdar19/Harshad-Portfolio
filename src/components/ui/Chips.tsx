import styles from "./ui.module.css";

interface ChipsProps {
  items: readonly string[];
  /** Accessible name for the list, e.g. "Tech stack". */
  label: string;
  className?: string;
}

/** A wrapping list of small outlined tech chips. */
export function Chips({ items, label, className }: ChipsProps) {
  return (
    <ul className={`${styles.chips} ${className ?? ""}`} aria-label={label}>
      {items.map((item) => (
        <li key={item} className={styles.chip}>
          {item}
        </li>
      ))}
    </ul>
  );
}
