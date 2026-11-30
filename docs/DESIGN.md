# Design system: "Two-Ink Riso"

The site is printed, not rendered: a risograph zine on uncoated paper. Two inks (Medium Blue and
Fluorescent Pink) overprint into violet, yellow stickers sit on top, display type is printed slightly
out of register, and the portrait is a halftone. It should feel hand-made, loud and confident, like a
gig poster for an engineer, and never like a SaaS template.

## Never

- No dark mode, gradients on text, glassmorphism, glows, blurred blobs or drop shadows that look digital.
- No monospace "terminal" labels, `§ 01` / `// 01` numbering or serif italics.
- No bento grids of identical rounded cards. Corners are square (`--radius: 2px`) except pill chips.
- No raw hex in components (tokens only), except inside SVG data URIs and the OG image.

## Tokens (`src/app/globals.css`)

| Token                     | Use                                                                             |
| ------------------------- | ------------------------------------------------------------------------------- |
| `--paper`, `--paper-2/3`  | page stock; slightly darker stock for bands                                     |
| `--ink`                   | body text (deep blue-black)                                                     |
| `--ink-2`, `--muted`      | secondary text, metadata (both AA on paper)                                     |
| `--blue`                  | display type, rules, links, chips, halftone dots (AA on paper)                  |
| `--pink`                  | big fills, shapes, misregistration. **Never small text on paper.**              |
| `--pink-ink`              | small pink text on paper (AA)                                                   |
| `--yellow`                | stickers, kicker tabs, emphasis underline. Text on it: `--ink`.                 |
| `--violet`                | pink × blue overprint; also a dark band colour (text on it: paper)              |
| `--line`, `--line-strong` | rules                                                                           |
| `--dots`, `--dots-size`   | halftone dot fill: `background: var(--dots); background-size: var(--dots-size)` |
| `--misreg-x/y`            | offset of the pink copy behind display type                                     |
| `--ease`, `--ease-print`  | entrance easing; sticker overshoot                                              |

Contrast pairs that pass AA: ink/ink-2/muted/blue/pink-ink on paper; ink on pink (4.6:1, use ≥ 16px
bold); ink or blue on yellow; paper or yellow on violet; paper on blue.

## Type

One variable family, **Archivo** (`--font-sans`), with a width axis:

- `.display`: condensed (68%), 900 weight, uppercase, tight leading, blue. Add `.misreg` for the
  pink offset copy (display sizes only, ≥ 32px).
- Body: normal width, 17px / 1.6, `--ink`.
- `.label`: expanded (125%) bold caps at 12px for kickers, metadata and buttons.
- Code-ish strings (`FOR UPDATE SKIP LOCKED`) use `<code>` (system mono).

## Print vocabulary

- **Misregistration**: `.misreg` on display type; offset pink blocks behind images and cards
  (a pink rectangle translated ~8–12px down-right behind a paper/blue element).
- **Stickers**: yellow (or pink) rotated (−4° to 6°) badges with ink text, for numbers and callouts.
  They "press" in with `--ease-print`.
- **Halftone**: `--dots` fields as decoration (corners, behind numbers), and the portrait.
- **Highlighter**: key terms (the ones highlighted on the résumé) get a static yellow marker stroke
  via `<RichText>` emphasis or `SkillGroup.highlights`. Not animated, and only on paper or pink grounds.
- **Rules**: 2px solid `--blue` for structure; 1px `--line` for list separators. Dashed rules are fine.
- **Bands**: full-bleed colour bands (pink, violet or yellow) break up the page. Max one per section.

## Motion

Motion is printing, not floating: inks _register_ into place, stickers are _pressed_ on, highlighter
strokes _sweep_, buttons _sink_ into their ink block.

- `<Reveal>` (fade + lift) for block entrances.
- **Ink effects**: give an element `data-ink="…"` and `<InkObserver>` adds `data-ink-on` the first time
  it is ~60% in view (staggered via `--ink-delay`). Style the hidden state with
  `[data-anim] [data-ink="…"]:not([data-ink-on])`, so it only exists when motion is allowed.
  Built in: `mark` (highlighter sweep, from `<RichText>`) and `register` (pink pass slides into
  place, on every section title).
- `.ink-press`: buttons on an offset ink block (`--press-color`) that sink on hover and press.
- The hero animates with CSS keyframes (never hidden behind hydration); the impact numbers count up
  from server-rendered final values; the portrait tilts toward a fine pointer.
- Reduced motion: `<html data-anim>` is not set, CSS animations collapse, Motion uses
  `reducedMotion="user"`. Every resting state is the default style. No infinite animations.

## Layout and accessibility

- `.container` (max 1240px) and `.section` (vertical rhythm). Mobile first; no horizontal scroll at
  320px; touch targets ≥ 44px; one `h1` (hero), one `h2` per section, `h3` for items.
- Every section: `<section id="…" className="section" aria-labelledby="…-title">` with a
  `<SectionHeader kicker title titleId>`.
- Decorative shapes are `aria-hidden`. Images have real `alt` text.
- All copy comes from `src/content/profile.ts`. Never hard-code copy in components.

## Section map (`src/app/page.tsx`)

| Order | id         | Component     | Notes                                              |
| ----- | ---------- | ------------- | -------------------------------------------------- |
| 1     | (hero)     | `Hero`        | name poster, halftone portrait, pitch, CTAs (`h1`) |
| 2     | (none)     | `ImpactStrip` | pink band of headline numbers (`aria-label`)       |
| 3     | `about`    | `About`       | summary, facts, education                          |
| 4     | `work`     | `Work`        | Frautect experience                                |
| 5     | `projects` | `Projects`    | featured project + five project prints             |
| 6     | `skills`   | `Skills`      | nine skill groups                                  |
| 7     | `contact`  | `Contact`     | yellow band: email, copy, LinkedIn, résumé         |

## Primitives (`src/components/ui`)

- `<SectionHeader kicker="Selected projects" title="Things I’ve built" intro="…" titleId="projects-title" />`
- `<Reveal delay={0.1} as="li">`: fade and lift on first view.
- `<RichText line={{ text, emphasis }} />`: emphasis phrases become `<strong>` with a yellow highlighter.
- `<Chips items={stack} label="Tech stack" />`: pill chips.
- `<CopyEmail email className />`: copy button with a live-region confirmation.

## Conventions

- Server Components by default; `"use client"` only for leaves that need state, effects or Motion.
- One CSS Module per component, tokens only.
- Never use `new Date()`, `Math.random()` or `Date.now()` in Server Components (static prerendering).
