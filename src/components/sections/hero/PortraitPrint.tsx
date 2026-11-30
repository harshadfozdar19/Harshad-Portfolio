"use client";

import Image from "next/image";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./PortraitPrint.module.css";

interface PortraitPrintProps {
  /** Halftone riso print (960×1200). The default, preloaded view. */
  print?: string;
  /** Colour photo (720×900), lazy-loaded underneath for the toggle. */
  photo?: string;
  alt: string;
  /** Shown as a monogram block when there is no image at all. */
  initials: string;
  /** Sticker (or other overlay) pinned to the print's corner. */
  children?: ReactNode;
}

/** Rendered width of the portrait column; keep in step with Hero.module.css. */
const SIZES = "(min-width: 900px) min(30vw, 410px), min(78vw, 360px)";

/** Max tilt of the print, in degrees, and max shift of the pink block, in px. */
const MAX_TILT = 6;
const MAX_SHIFT = 5;
/** On touch screens the tilt follows scrolling instead, more gently. */
const SCROLL_AMOUNT = 0.55;
const SPRING = { stiffness: 170, damping: 20, mass: 0.6 };

const NO_REDUCED_MOTION = "(prefers-reduced-motion: no-preference)";
const FINE_POINTER = "(hover: hover) and (pointer: fine)";

const clamp = (value: number) => Math.min(1, Math.max(-1, value));

/**
 * The hero portrait, pasted on like a print over a misregistered pink block. When both images
 * exist, a toggle crossfades from the halftone print to the colour photo.
 *
 * With a mouse, the print tilts toward the cursor and the pink block slides the other way (the
 * second ink reacting out of register). On touch screens the same tilt follows the print through
 * the viewport as the page scrolls. Both are off for reduced motion.
 */
export function PortraitPrint({ print, photo, alt, initials, children }: PortraitPrintProps) {
  const [showPhoto, setShowPhoto] = useState(false);
  const canToggle = Boolean(print && photo);
  const photoVisible = !print || showPhoto;

  const sheetRef = useRef<HTMLDivElement>(null);
  // Pointer (or scroll) position over the print, -1…1 on each axis; 0 is centred.
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, SPRING);
  const smoothY = useSpring(pointerY, SPRING);
  const rotateX = useTransform(smoothY, (v) => -v * MAX_TILT);
  const rotateY = useTransform(smoothX, (v) => v * MAX_TILT);
  const blockX = useTransform(smoothX, (v) => -v * MAX_SHIFT);
  const blockY = useTransform(smoothY, (v) => -v * MAX_SHIFT);
  const { scrollYProgress } = useScroll({ target: sheetRef, offset: ["start end", "end start"] });

  useEffect(() => {
    const sheet = sheetRef.current;
    if (!sheet) return;

    const motionOk = window.matchMedia(NO_REDUCED_MOTION);
    const finePointer = window.matchMedia(FINE_POINTER);
    let frame = 0;
    let clientX = 0;
    let clientY = 0;
    let detach: (() => void) | null = null;

    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      pointerX.set(0);
      pointerY.set(0);
    };

    const update = () => {
      frame = 0;
      const rect = sheet.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointerX.set(clamp(((clientX - rect.left) / rect.width) * 2 - 1));
      pointerY.set(clamp(((clientY - rect.top) / rect.height) * 2 - 1));
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      clientX = event.clientX;
      clientY = event.clientY;
      if (!frame) frame = requestAnimationFrame(update);
    };

    const attachPointer = () => {
      sheet.addEventListener("pointermove", onMove, { passive: true });
      sheet.addEventListener("pointerleave", reset, { passive: true });
      return () => {
        sheet.removeEventListener("pointermove", onMove);
        sheet.removeEventListener("pointerleave", reset);
      };
    };

    // Touch: tilt back as the print travels up through the viewport (0 → 1 progress).
    const attachScroll = () => {
      const follow = (progress: number) => pointerY.set(clamp((progress - 0.5) * 2) * SCROLL_AMOUNT);
      follow(scrollYProgress.get());
      return scrollYProgress.on("change", follow);
    };

    const sync = () => {
      detach?.();
      detach = null;
      reset();
      if (!motionOk.matches) return;
      detach = finePointer.matches ? attachPointer() : attachScroll();
    };

    sync();
    motionOk.addEventListener("change", sync);
    finePointer.addEventListener("change", sync);
    return () => {
      motionOk.removeEventListener("change", sync);
      finePointer.removeEventListener("change", sync);
      detach?.();
      cancelAnimationFrame(frame);
    };
  }, [pointerX, pointerY, scrollYProgress]);

  return (
    <div className={styles.portrait}>
      <div ref={sheetRef} className={styles.sheet} data-print-sheet="">
        <motion.span className={styles.block} style={{ x: blockX, y: blockY }} aria-hidden="true" />
        <motion.div className={styles.tilt} style={{ rotateX, rotateY }}>
          <div className={styles.frame} data-view={photoVisible ? "photo" : "print"}>
            {print ? (
              <Image
                src={print}
                width={960}
                height={1200}
                sizes={SIZES}
                preload
                alt={photoVisible ? "" : alt}
                aria-hidden={photoVisible ? true : undefined}
                className={`${styles.image} ${styles.print}`}
              />
            ) : null}
            {photo ? (
              <Image
                src={photo}
                width={720}
                height={900}
                sizes={SIZES}
                preload={!print}
                loading={print ? "lazy" : undefined}
                alt={photoVisible ? alt : ""}
                aria-hidden={photoVisible ? undefined : true}
                className={`${styles.image} ${styles.photo}`}
              />
            ) : null}
            {!print && !photo ? (
              <span className={`display ${styles.monogram}`} aria-hidden="true">
                {initials}
              </span>
            ) : null}
          </div>
          {children}
        </motion.div>
      </div>

      {canToggle ? (
        <button
          type="button"
          className={styles.toggle}
          aria-pressed={showPhoto}
          onClick={() => setShowPhoto((value) => !value)}
        >
          <span className={styles.toggleBox} aria-hidden="true" />
          See the photo
        </button>
      ) : null}
    </div>
  );
}
