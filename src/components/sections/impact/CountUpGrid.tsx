"use client";

import { useEffect, useRef, type ReactNode } from "react";

const DURATION_MS = 1400;
/** Keep in step with the `--i` stagger in ImpactStrip.module.css. */
const STAGGER_MS = 90;
/** Digit runs, with optional thousands separators and decimals: "330", "1,200", "4.5". */
const NUMBER = /\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?/g;

type Part = string | { target: number; decimals: number; grouped: boolean };

function parse(text: string): Part[] {
  const parts: Part[] = [];
  let last = 0;
  for (const match of text.matchAll(NUMBER)) {
    const index = match.index ?? 0;
    if (index > last) parts.push(text.slice(last, index));
    const raw = match[0];
    parts.push({
      target: Number(raw.replace(/,/g, "")),
      decimals: raw.includes(".") ? raw.split(".")[1].length : 0,
      grouped: raw.includes(","),
    });
    last = index + raw.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function render(parts: Part[], progress: number): string {
  return parts
    .map((part) => {
      if (typeof part === "string") return part;
      const factor = 10 ** part.decimals;
      const value = Math.round(part.target * progress * factor) / factor;
      return part.grouped
        ? value.toLocaleString("en-US", {
            minimumFractionDigits: part.decimals,
            maximumFractionDigits: part.decimals,
          })
        : value.toFixed(part.decimals);
    })
    .join("");
}

const easeOut = (t: number) => 1 - (1 - t) ** 4;

/**
 * The impact strip's `<dl>`. The first time it scrolls into view it sets `data-on` (CSS staggers
 * the cells in) and counts every number inside each `[data-count]` value up from 0.
 *
 * The server renders the final strings (crawlers, no-JS and hydration all see real values); the
 * count only rewrites the text node in requestAnimationFrame, never through React state. Without
 * `html[data-anim]` (reduced motion) the values are left untouched.
 */
export function CountUpGrid({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDListElement>(null);

  useEffect(() => {
    const grid = ref.current;
    if (!grid) return;
    const show = () => grid.setAttribute("data-on", "");

    const animate =
      document.documentElement.hasAttribute("data-anim") &&
      "IntersectionObserver" in window &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!animate) {
      show();
      return;
    }

    const jobs = Array.from(grid.querySelectorAll<HTMLElement>("[data-count]")).flatMap((el, index) => {
      const node = el.firstChild;
      if (!(node instanceof Text) || el.childNodes.length !== 1) return [];
      const final = node.nodeValue ?? "";
      return [{ node, final, parts: parse(final), delay: index * STAGGER_MS, text: final }];
    });

    let frame = 0;
    const paint = (job: (typeof jobs)[number], progress: number) => {
      const next = progress >= 1 ? job.final : render(job.parts, easeOut(progress));
      if (next !== job.text) {
        job.node.nodeValue = next;
        job.text = next;
      }
    };

    const run = () => {
      jobs.forEach((job) => paint(job, 0)); // zero before the cells are shown
      show();
      const start = performance.now();
      const tick = (now: number) => {
        let done = true;
        for (const job of jobs) {
          const progress = Math.min(1, Math.max(0, (now - start - job.delay) / DURATION_MS));
          if (progress < 1) done = false;
          paint(job, progress);
        }
        frame = done ? 0 : requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        run();
      },
      { threshold: 0.3 },
    );
    observer.observe(grid);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      jobs.forEach((job) => paint(job, 1));
    };
  }, []);

  return (
    <dl ref={ref} className={className}>
      {children}
    </dl>
  );
}
