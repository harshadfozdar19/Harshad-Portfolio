import { Fragment } from "react";
import type { RichLine } from "@/content/types";
import styles from "./ui.module.css";

/**
 * Splits `text` into plain and emphasised runs. Phrases must appear verbatim; the earliest
 * match wins, and at a tie the longest phrase. Missing phrases are ignored.
 */
function split(text: string, phrases: readonly string[]): { text: string; strong: boolean }[] {
  const runs: { text: string; strong: boolean }[] = [];
  let cursor = 0;
  while (cursor < text.length) {
    let at = -1;
    let phrase = "";
    for (const candidate of phrases) {
      if (!candidate) continue;
      const index = text.indexOf(candidate, cursor);
      if (index === -1) continue;
      if (at === -1 || index < at || (index === at && candidate.length > phrase.length)) {
        at = index;
        phrase = candidate;
      }
    }
    if (at === -1) break;
    if (at > cursor) runs.push({ text: text.slice(cursor, at), strong: false });
    runs.push({ text: phrase, strong: true });
    cursor = at + phrase.length;
  }
  if (cursor < text.length) runs.push({ text: text.slice(cursor), strong: false });
  return runs;
}

/** Renders a RichLine with its emphasis phrases as <strong> under a yellow ink underline. */
export function RichText({ line }: { line: RichLine }) {
  return (
    <>
      {split(line.text, line.emphasis ?? []).map((run, index) =>
        run.strong ? (
          <strong key={index} className={styles.strong} data-ink="mark">
            {run.text}
          </strong>
        ) : (
          <Fragment key={index}>{run.text}</Fragment>
        ),
      )}
    </>
  );
}
