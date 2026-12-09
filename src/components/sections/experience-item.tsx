"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import type { Role } from "@/content/site";
import { Tag } from "@/components/ui/primitives";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * One timeline entry. As it scrolls through the viewport an ember line draws
 * down its segment and the node lights up; the card, bullets and tags then
 * stagger in. Static for reduced-motion users.
 */
export function ExperienceItem({ role, index, last }: { role: Role; index: number; last: boolean }) {
  const ref = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.55"] });
  const draw = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });
  const nodeOn = useTransform(scrollYProgress, [0, 0.04], [0, 1]);
  const nodeScale = useTransform(scrollYProgress, [0, 0.04, 0.12], [0.6, 1.35, 1]);

  const inView = { once: true, margin: "0px 0px -15% 0px" } as const;
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.07, delayChildren: reduce ? 0 : 0.1 } },
  };
  const item = {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 12 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
  };

  return (
    <li ref={ref} className="group relative grid gap-3 md:grid-cols-12 md:gap-8">
      <motion.div
        className="md:col-span-3 md:pt-6"
        initial={reduce ? false : { opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={inView}
        transition={{ duration: 0.8, ease }}
      >
        <p className="font-mono text-[0.72rem] uppercase tracking-[0.12em] md:sticky md:top-28">
          <time className={`block ${index === 0 ? "text-ember-soft" : "text-paper-dim"}`}>{role.period}</time>
          <span className="mt-1 block text-paper-mute">{role.type}</span>
        </p>
      </motion.div>

      <div className={`relative pl-9 md:col-span-9 md:pl-10 ${last ? "" : "pb-10 sm:pb-12"}`}>
        {/* Track + scroll-drawn ember progress */}
        <span aria-hidden className={`absolute left-0 top-0 w-px ${last ? "h-8" : "h-full"} bg-line-strong`} />
        {!last && (
          <motion.span
            aria-hidden
            style={{ scaleY: reduce ? 1 : draw }}
            className="absolute left-0 top-0 h-full w-px origin-top bg-gradient-to-b from-ember via-ember/70 to-ember/20"
          />
        )}
        {/* Node */}
        <span aria-hidden className="absolute -left-[6px] top-7 grid size-[13px] place-items-center rounded-full border border-line-strong bg-ink-950">
          <motion.span
            style={reduce ? undefined : { opacity: nodeOn, scale: nodeScale }}
            className={`size-[7px] rounded-full bg-ember ${index === 0 ? "animate-pulse-dot" : ""}`}
          />
        </span>

        <motion.div initial={reduce ? false : { opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={inView} transition={{ duration: 0.9, ease }}>
          <SpotlightCard className="rounded-3xl border border-transparent p-5 transition-[border-color,background-color,transform] duration-500 ease-[var(--ease-out-expo)] hover:border-line hover:bg-tint/[0.015] sm:p-6 md:hover:translate-x-1">
            <motion.div variants={container} initial="hidden" whileInView="show" viewport={inView}>
              <motion.h3 variants={item} className="text-[1.35rem] font-medium leading-snug tracking-[-0.02em] sm:text-[1.5rem]">
                {role.title}
              </motion.h3>
              <motion.p variants={item} className="mt-1 text-paper-dim">
                {role.company}
              </motion.p>
              <motion.p variants={item} className="mt-4 text-sm text-paper-mute">
                {role.summary}
              </motion.p>
              <ul className="mt-4 max-w-3xl space-y-2.5 text-[0.95rem] leading-relaxed text-paper-dim">
                {role.bullets.map((b) => (
                  <motion.li key={b} variants={item} className="relative pl-5">
                    <span
                      aria-hidden
                      className="absolute left-0 top-[0.75em] h-px w-2.5 bg-paper-mute transition-all duration-500 group-hover:w-3.5 group-hover:bg-ember"
                    />
                    {b}
                  </motion.li>
                ))}
              </ul>
              <motion.ul variants={item} className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies used">
                {role.stack.map((s) => (
                  <li key={s}>
                    <Tag>{s}</Tag>
                  </li>
                ))}
              </motion.ul>
            </motion.div>
          </SpotlightCard>
        </motion.div>
      </div>
    </li>
  );
}
