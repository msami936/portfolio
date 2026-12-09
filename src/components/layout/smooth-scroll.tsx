"use client";

import { ReactLenis, type LenisRef } from "lenis/react";
import type Lenis from "lenis";
import { useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import "lenis/dist/lenis.css";

/** Anchor scroll duration (s). The nav offset comes from CSS scroll-padding-top, which Lenis honours. */
export const ANCHOR_DURATION = 1.4;

// Module-level handle so components can reach Lenis without subscribing to it
// (useLenis() re-renders its host and measurably delayed first paint).
let instance: Lenis | null = null;
export const getLenis = () => instance;
const setRef = (r: LenisRef | null) => {
  instance = r?.lenis ?? null;
};

/**
 * Inertial smooth scrolling (Lenis) for wheel and trackpad. Touch devices keep
 * native momentum scrolling, and reduced-motion users get plain native scroll.
 * In-page anchor links are animated with the same easing.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  if (reduce) return <>{children}</>;
  return (
    <ReactLenis
      root
      ref={setRef}
      options={{
        lerp: 0.085,
        smoothWheel: true,
        wheelMultiplier: 1,
        anchors: { duration: ANCHOR_DURATION },
      }}
    >
      {children}
    </ReactLenis>
  );
}
