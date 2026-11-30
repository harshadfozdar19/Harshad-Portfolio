"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** How long between two ink effects that enter the view together (e.g. highlights on one line). */
const STAGGER_MS = 110;
const MAX_STAGGER_MS = 660;

/**
 * Plays the scroll-triggered "ink" effects. Any element with a `data-ink` attribute gets
 * `data-ink-on` the first time it is mostly in view; CSS keyed on those attributes does the
 * rest (highlighter sweeps, title registration). Effects that enter together are staggered.
 *
 * The effects only start hidden when <html data-anim> is set, which the head script does before
 * first paint unless the visitor prefers reduced motion. So with no JS or reduced motion, every
 * highlight and title is simply shown in its final state.
 */
export function InkObserver() {
  // Re-scan after client-side navigations (e.g. the 404 page's link home): the layout, and this
  // component with it, stays mounted while the page content is replaced.
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-ink]:not([data-ink-on])"));
    if (targets.length === 0) return;

    if (!root.hasAttribute("data-anim") || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.setAttribute("data-ink-on", ""));
      return;
    }

    // "In view" = 60% of the element is visible, or (for elements taller than the screen) it covers
    // at least a third of the viewport. Otherwise a tall card could never qualify and stay hidden.
    const isInView = (entry: IntersectionObserverEntry) =>
      entry.isIntersecting &&
      (entry.intersectionRatio >= 0.6 || entry.intersectionRect.height >= window.innerHeight * 0.33);

    const observer = new IntersectionObserver(
      (entries) => {
        const entering = entries.filter(isInView);
        entering.forEach((entry, index) => {
          const el = entry.target as HTMLElement;
          el.style.setProperty("--ink-delay", `${Math.min(index * STAGGER_MS, MAX_STAGGER_MS)}ms`);
          el.setAttribute("data-ink-on", "");
          observer.unobserve(el);
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: [0, 0.1, 0.25, 0.4, 0.6] },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
