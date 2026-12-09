"use client";

import { useAnimate, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];
const EASE_IN: [number, number, number, number] = [0.7, 0, 0.84, 0];

/**
 * Cycles through phrases: the current one slides up and out, then the next
 * slides up and in. Only one phrase is ever visible.
 *
 * Every phrase is stacked invisibly in the same grid cell so the line is always
 * as wide as the longest phrase and the layout never shifts. The visible phrase
 * is ONE persistent element whose text is swapped while hidden, rather than a
 * new element per phrase: a freshly mounted text element counts as a new paint
 * and would push Largest Contentful Paint seconds later. The first phrase is
 * server-rendered; reduced-motion users see only that phrase.
 */
export function RotatingWords({ words, interval = 2800, className = "" }: { words: string[]; interval?: number; className?: string }) {
  const [scope, animate] = useAnimate<HTMLSpanElement>();
  const reduce = useReducedMotion();
  const index = useRef(0);

  useEffect(() => {
    if (reduce || words.length < 2) return;
    let cancelled = false;
    const id = window.setInterval(async () => {
      const el = scope.current;
      if (!el) return;
      await animate(el, { y: "-70%", opacity: 0 }, { duration: 0.28, ease: EASE_IN });
      if (cancelled) return;
      index.current = (index.current + 1) % words.length;
      el.textContent = words[index.current];
      await animate(el, { y: ["70%", "0%"], opacity: [0, 1] }, { duration: 0.5, ease: EASE_OUT });
    }, interval);
    return () => {
      cancelled = true;
      window.clearInterval(id);
    };
  }, [reduce, words, interval, animate, scope]);

  return (
    <span aria-hidden className="relative inline-grid overflow-hidden pb-[0.14em] align-bottom">
      {words.map((w) => (
        <span key={w} className={`invisible col-start-1 row-start-1 whitespace-nowrap ${className}`}>
          {w}
        </span>
      ))}
      <span ref={scope} className={`col-start-1 row-start-1 whitespace-nowrap ${className}`}>
        {words[0]}
      </span>
    </span>
  );
}
