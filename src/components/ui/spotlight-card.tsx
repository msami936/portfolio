"use client";

import type { ComponentPropsWithoutRef } from "react";

/** A surface that renders a soft ember glow following the pointer. */
export function SpotlightCard({ className = "", children, ...rest }: ComponentPropsWithoutRef<"div">) {
  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  }
  return (
    <div onPointerMove={onMove} className={`spotlight ${className}`} {...rest}>
      {children}
    </div>
  );
}
