"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  // Interpolates colour from the muted text tone (AA contrast) up to full ink,
  // rather than fading opacity, so every word stays readable at every moment.
  const lit = useTransform(progress, range, [0, 100]);
  const y = useTransform(progress, range, [6, 0]);
  return (
    <motion.span
      style={{ "--lit": lit, y } as never}
      className="inline-block text-[color-mix(in_srgb,var(--paper)_calc(var(--lit)*1%),var(--paper-mute))] will-change-transform"
    >
      {children}
    </motion.span>
  );
}

/**
 * Paragraph whose words brighten one after another as it scrolls through the
 * viewport. A visually hidden copy carries the text for screen readers; the
 * animated words are aria-hidden. Reduced-motion users see it fully lit.
 */
export function ScrollText({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.88", "end 0.55"] });
  const words = text.split(" ");

  if (reduce) return <p className={className}>{text}</p>;

  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      {words.map((w, i) => {
        const start = i / words.length;
        return (
          <span key={i} aria-hidden>
            <Word progress={scrollYProgress} range={[start, Math.min(1, start + 2.5 / words.length)]}>
              {w}
            </Word>{" "}
          </span>
        );
      })}
    </p>
  );
}
