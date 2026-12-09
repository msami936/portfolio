"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";

import type { Theme } from "@/lib/theme";

function subscribe(onChange: () => void) {
  const mo = new MutationObserver(onChange);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  // Follow the OS setting live until the visitor picks a theme explicitly.
  const mq = matchMedia("(prefers-color-scheme: light)");
  const onSystem = () => {
    if (!localStorage.getItem("theme")) document.documentElement.dataset.theme = mq.matches ? "light" : "dark";
  };
  mq.addEventListener("change", onSystem);
  return () => {
    mo.disconnect();
    mq.removeEventListener("change", onSystem);
  };
}

const getTheme = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

/** Current theme, reactive to changes. `null` during server render. */
export function useTheme(): Theme | null {
  return useSyncExternalStore(subscribe, getTheme, () => null);
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useTheme();
  const next: Theme = theme === "light" ? "dark" : "light";

  function toggle() {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage unavailable: theme still applies for this visit */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme ? `Switch to ${next} theme` : "Toggle colour theme"}
      title={theme ? `Switch to ${next} theme` : undefined}
      className={`group relative grid size-10 place-items-center overflow-hidden rounded-full border border-line-strong text-paper-dim transition-colors hover:text-paper ${className}`}
    >
      {/* Both icons are rendered; CSS picks one from data-theme, so SSR matches. */}
      <Sun
        aria-hidden
        className="absolute size-4 transition-all duration-500 ease-[var(--ease-out-expo)] [[data-theme=dark]_&]:-translate-y-6 [[data-theme=dark]_&]:rotate-90 [[data-theme=dark]_&]:opacity-0"
      />
      <Moon
        aria-hidden
        className="absolute size-4 transition-all duration-500 ease-[var(--ease-out-expo)] [[data-theme=light]_&]:translate-y-6 [[data-theme=light]_&]:-rotate-90 [[data-theme=light]_&]:opacity-0"
      />
    </button>
  );
}
