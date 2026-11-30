export interface Profile {
  name: string;
  firstName: string;
  lastName: string;
  /** Short role used in titles and structured data. */
  role: string;
  /** Hero tagline, split into the two halves of the job title. */
  roleParts: readonly [string, string];
  location: string;
  email: string;
  linkedin: string;
  github: string;
  /** Current position, one line. */
  current: { title: string; company: string; since: string };
  /** One-sentence pitch for the hero, with highlighter phrases. */
  pitch: RichLine;
  /** Professional summary paragraphs (About section), with highlighter phrases. */
  summary: RichLine[];
  openTo: string[];
  workModes: string;
  /** Static year for the footer: `new Date()` would break static prerendering. */
  year: number;
  /**
   * Colour portrait (4:5, 720×900), a path under /public. Used for structured data and the
   * "photo" side of the hero portrait. NEXT_PUBLIC_PROFILE_PHOTO overrides; "" hides both portraits.
   */
  photo?: string;
  /** Risograph halftone print of the same portrait (4:5, 960×1200). The default hero image. */
  photoPrint?: string;
  /** Résumé PDF path under /public. NEXT_PUBLIC_RESUME_URL overrides; "" hides résumé links. */
  resume?: string;
}

/** A headline number. `value` is display text (it may hold ranges or arrows), not a number to animate. */
export interface Stat {
  value: string;
  label: string;
}

/**
 * Text with phrases to mark with the yellow highlighter (the same terms highlighted on the résumé).
 * Each phrase must appear verbatim in `text`.
 */
export interface RichLine {
  text: string;
  emphasis?: string[];
}

export interface Experience {
  company: string;
  companyShort: string;
  role: string;
  location: string;
  start: string;
  end: string;
  /** ISO dates for <time dateTime>. `endIso` is omitted while current. */
  startIso: string;
  endIso?: string;
  current?: boolean;
  summary: RichLine;
  points: RichLine[];
  stack: string[];
}

export interface Comparison {
  label: string;
  before: string;
  after: string;
  /** after / before, 0–1, used to size the "after" bar. */
  ratio: number;
}

export interface Project {
  /** Stable id, used for anchors and React keys. */
  slug: string;
  title: string;
  org: "Frautect" | "Personal";
  period: string;
  stack: string[];
  /** The problem, in one or two sentences ("Context" on the résumé). */
  context: RichLine;
  points: RichLine[];
  /** The project's headline number, shown as a printed sticker. */
  metric: Stat;
  featured?: boolean;
  /** Before/after figures for the featured project. */
  comparison?: Comparison[];
}

export interface SkillGroup {
  title: string;
  items: string[];
  /** Items (verbatim from `items`) to mark with the highlighter: the core skills. */
  highlights?: string[];
}

export interface Education {
  school: string;
  degree: string;
  location: string;
  period: string;
  grade: string;
}

export interface NavItem {
  id: string;
  label: string;
}
