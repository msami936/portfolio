"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowDownToLine, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { nav, profile } from "@/content/site";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Logo } from "@/components/ui/logo";
import { ANCHOR_DURATION, getLenis } from "@/components/layout/smooth-scroll";

export function Nav() {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const pendingTarget = useRef<string | null>(null);

  // Mobile links: close the menu first (which unlocks scrolling), then scroll.
  function navigateFromMenu(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
    e.preventDefault();
    pendingTarget.current = id;
    setOpen(false);
  }

  // Glass background after leaving the top; hide on scroll down, reveal on scroll up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      // Only react to clear movement: smooth scrolling eases out in tiny steps
      // that must not flip the nav back into view.
      if (y <= 480 || y < last - 4) setHidden(false);
      else if (y > last + 4) setHidden(true);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the last section whose top has passed 40% of the viewport.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      let current = nav[0].id;
      for (const n of nav) {
        const el = document.getElementById(n.id);
        if (el && el.getBoundingClientRect().top <= line) current = n.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Mobile menu: lock scroll, close on Escape, then either scroll to the
  // chosen section or return focus to the menu button.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.classList.add("menu-open");
    const lenis = getLenis();
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const btn = menuButton.current;
    return () => {
      root.classList.remove("menu-open");
      lenis?.start();
      window.removeEventListener("keydown", onKey);
      const id = pendingTarget.current;
      pendingTarget.current = null;
      if (id) {
        const el = document.getElementById(id);
        requestAnimationFrame(() => {
          if (el && lenis) lenis.scrollTo(el, { duration: ANCHOR_DURATION });
          else el?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
          history.replaceState(null, "", `#${id}`);
        });
      } else {
        btn?.focus({ preventScroll: true });
      }
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-[var(--ease-out-expo)] ${
        hidden && !open ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="mx-auto max-w-[1200px] px-3 pt-3 sm:px-5 sm:pt-4">
        <nav
          aria-label="Primary"
          className={`flex h-14 items-center justify-between rounded-full border pl-4 pr-2 transition-[background,border-color,box-shadow] duration-500 ${
            scrolled || open
              ? "border-line bg-ink-900/75 shadow-[var(--float-shadow)] backdrop-blur-xl"
              : "border-transparent bg-transparent"
          }`}
        >
          <a href="#home" className="flex items-center rounded-full pr-2" aria-label={`${profile.name}, back to top`}>
            <span className="lg:hidden">
              <Logo id="logo-nav-sm" showName={false} />
            </span>
            <span className="hidden lg:block">
              <Logo id="logo-nav-lg" />
            </span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? "true" : undefined}
                  className={`relative rounded-full px-3.5 py-2 text-[0.82rem] transition-colors ${
                    active === item.id ? "text-paper" : "text-paper-mute hover:text-paper"
                  }`}
                >
                  {active === item.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-tint/[0.07]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1.5">
            <ThemeToggle />
            <a
              href={profile.resume}
              download
              className="hidden h-10 items-center gap-2 rounded-full bg-paper px-4 text-[0.82rem] font-medium text-ink-950 transition-colors hover:bg-paper-hover sm:inline-flex"
            >
              <ArrowDownToLine className="size-3.5" aria-hidden />
              Resume
            </a>
            <button
              ref={menuButton}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid size-10 place-items-center rounded-full border border-line-strong text-paper md:hidden"
            >
              {open ? <X className="size-4" aria-hidden /> : <Menu className="size-4" aria-hidden />}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="backdrop"
            aria-hidden
            onClick={() => setOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-x-0 top-0 -z-10 h-dvh bg-ink-950/60 md:hidden"
          />
        )}
        {open && (
          <motion.div
            key="menu"
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-3 top-[4.75rem] rounded-3xl border border-line bg-ink-900/95 p-3 shadow-2xl backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col">
              {nav.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i + 0.05 }}
                >
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => navigateFromMenu(e, item.id)}
                    className="flex items-baseline justify-between rounded-2xl px-4 py-3.5 text-2xl tracking-tight text-paper hover:bg-tint/[0.04]"
                  >
                    {item.label}
                    <span className="font-mono text-xs text-paper-mute">0{i + 1}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <a
              href={profile.resume}
              download
              onClick={() => setOpen(false)}
              className="mt-2 flex h-12 items-center justify-center gap-2 rounded-2xl bg-paper text-sm font-medium text-ink-950"
            >
              <ArrowDownToLine className="size-4" aria-hidden /> Download resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
