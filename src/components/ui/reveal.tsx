"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number;
  y?: number;
};

/**
 * Fades and lifts its children into view once, when scrolled into the viewport.
 * Content is fully visible immediately when the user prefers reduced motion.
 */
export function Reveal({ delay = 0, y = 18, children, ...rest }: RevealProps) {
  const reduce = useReducedMotion();
  if (reduce) {
    // Drop any animation props: content is simply shown.
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { initial, whileInView, animate, transition, viewport, ...still } = rest;
    return <motion.div {...still}>{children}</motion.div>;
  }
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
