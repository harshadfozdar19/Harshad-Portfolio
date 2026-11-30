"use client";

import { motion } from "motion/react";

const PRINT_EASE = [0.22, 1, 0.36, 1] as const;
/** Sticker "press": a small overshoot, so the shorter bar snaps into place. */
const PRESS_EASE = [0.34, 1.56, 0.64, 1] as const;

interface GrowBarProps {
  className?: string;
  /** Final width as a fraction of the track, 0–1. */
  fraction: number;
  delay?: number;
  /** Snap in quickly with a slight overshoot (the "after" bar) instead of a slow even print. */
  snap?: boolean;
}

/**
 * A comparison bar that prints itself left to right the first time it scrolls into view.
 * Purely decorative (the values are real text beside it). Reduced motion skips the grow,
 * via <MotionConfig reducedMotion="user">.
 */
export function GrowBar({ className, fraction, delay = 0, snap = false }: GrowBarProps) {
  return (
    <motion.span
      aria-hidden="true"
      className={className}
      style={{ width: `${Math.min(Math.max(fraction, 0), 1) * 100}%`, originX: 0 }}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "0px 0px -40px 0px" }}
      transition={
        snap ? { duration: 0.55, delay, ease: PRESS_EASE } : { duration: 0.9, delay, ease: PRINT_EASE }
      }
    />
  );
}
