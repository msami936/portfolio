import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { Magnetic } from "./magnetic";

type Variant = "primary" | "secondary" | "ghost";

const base =
  "group relative inline-flex h-11 items-center justify-center gap-2 overflow-hidden rounded-full px-5 text-sm font-medium tracking-[-0.01em] transition-[background,color,border-color,box-shadow] duration-300 ease-[var(--ease-out-expo)] select-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-paper text-ink-950 hover:bg-white shadow-[0_0_0_1px_rgb(255_255_255/0.1),0_8px_30px_-8px_rgb(255_138_76/0.45)]",
  secondary: "border border-line-strong bg-white/[0.03] text-paper hover:border-white/25 hover:bg-white/[0.06]",
  ghost: "text-paper-dim hover:text-paper",
};

type Props = ComponentPropsWithoutRef<"a"> & {
  variant?: Variant;
  icon?: ReactNode;
  magnetic?: boolean;
};

/** Anchor styled as a button. Magnetic hover on fine pointers by default. */
export function ButtonLink({ variant = "primary", icon, magnetic = true, className = "", children, ...rest }: Props) {
  const el = (
    <a className={`${base} ${variants[variant]} ${className}`} {...rest}>
      <span className="relative">{children}</span>
      {icon && <span className="relative transition-transform duration-300 group-hover:translate-x-0.5">{icon}</span>}
    </a>
  );
  return magnetic ? <Magnetic>{el}</Magnetic> : el;
}
