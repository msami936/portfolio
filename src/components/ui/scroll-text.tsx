"use client";

import { motion, useReducedMotion, useScroll } from "motion/react";
import { useRef, type CSSProperties } from "react";

/**
 * Paragraph whose words brighten one after another as it scrolls through the
 * viewport. Scroll progress is written to ONE CSS variable (--p) on the
 * paragraph; each word derives its own brightness from it in CSS (see
 * .scroll-word in globals.css), so there is no per-word JS or layer.
 * Colour goes from the muted tone (AA contrast) to full ink rather than fading
 * opacity, so every word stays readable. A visually hidden copy carries the
 * text for screen readers; reduced-motion users see it fully lit.
 */
export function ScrollText({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.88", "end 0.55"] });
  const words = text.split(" ");
  // Each word lights over a window of --w; starts are spread so the last word
  // finishes exactly when progress reaches 1.
  const w = Math.min(1, 2.5 / words.length);
  const step = words.length > 1 ? (1 - w) / (words.length - 1) : 0;

  if (reduce) return <p className={className}>{text}</p>;

  return (
    <motion.p ref={ref} className={className} style={{ "--p": scrollYProgress, "--w": w } as never}>
      <span className="sr-only">{text}</span>
      {words.map((w, i) => (
        <span key={i} aria-hidden>
          <span className="scroll-word" style={{ "--s": i * step } as CSSProperties}>
            {w}
          </span>{" "}
        </span>
      ))}
    </motion.p>
  );
}
