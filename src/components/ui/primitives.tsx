import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { Reveal } from "./reveal";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Section({
  id,
  children,
  className = "",
  labelledBy,
}: {
  id: string;
  children: ReactNode;
  className?: string;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`relative py-24 sm:py-32 ${className}`}>
      {children}
    </section>
  );
}

/**
 * Editorial section header: numbered index + label, then a large title where
 * an optional fragment is set in the serif italic accent face.
 */
export function SectionHeader({
  index,
  label,
  id,
  title,
  accent,
  intro,
}: {
  index: string;
  label: string;
  id: string;
  title: string;
  accent?: string;
  intro?: ReactNode;
}) {
  return (
    <Reveal className="mb-14 grid gap-6 md:mb-20 md:grid-cols-12 md:gap-8">
      <div className="md:col-span-3">
        <p className="eyebrow flex items-center gap-3">
          <span className="text-ember">{index}</span>
          <span className="h-px w-8 bg-line-strong" aria-hidden />
          {label}
        </p>
      </div>
      <div className="md:col-span-9">
        <h2 id={id} className="text-balance text-[clamp(2rem,4.6vw,3.6rem)] font-medium leading-[1.02] tracking-[-0.035em]">
          {title}{" "}
          {accent && <span className="font-serif text-[1.08em] font-normal italic tracking-[-0.01em] text-paper-dim">{accent}</span>}
        </h2>
        {intro && <div className="mt-6 max-w-2xl text-pretty text-[1.05rem] leading-relaxed text-paper-dim">{intro}</div>}
      </div>
    </Reveal>
  );
}

export function Tag({ children, tone = "default" }: { children: ReactNode; tone?: "default" | "ember" }) {
  const tones = {
    default: "border-line text-paper-dim bg-white/[0.02]",
    ember: "border-ember/30 text-ember-soft bg-ember/[0.06]",
  };
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[0.7rem] leading-none tracking-wide ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function TextLink({ href, children, external = true }: { href: string; children: ReactNode; external?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group inline-flex items-center gap-1.5 text-sm text-paper transition-colors hover:text-ember"
    >
      <span className="underline decoration-line-strong underline-offset-4 transition-colors group-hover:decoration-ember">
        {children}
      </span>
      <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  );
}
