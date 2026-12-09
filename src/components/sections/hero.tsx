import { ArrowDownToLine, ArrowRight, MapPin } from "lucide-react";
import type { CSSProperties } from "react";
import { highlights, profile } from "@/content/site";
import { AgentGraph } from "@/components/visuals/agent-graph";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/primitives";
import { RotatingWords } from "@/components/ui/rotating-words";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";

const d = (ms: number) => ({ "--d": ms }) as CSSProperties;

export function Hero() {
  const words = profile.headline;
  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate overflow-hidden pt-28 sm:pt-36">
      {/* Atmosphere */}
      <div aria-hidden className="fade-in pointer-events-none absolute inset-0 -z-10" style={d(0)}>
        <div className="grid-bg absolute inset-0" />
        <div className="absolute -top-40 left-1/2 h-[640px] w-[1100px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--glow-ember),transparent)] blur-2xl" />
        <div className="absolute right-[-10%] top-[30%] h-[460px] w-[560px] rounded-full bg-[radial-gradient(closest-side,var(--glow-signal),transparent)] blur-2xl" />
      </div>

      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="rise flex flex-wrap items-center gap-2.5" style={d(0)}>
              {profile.availability && (
                <span className="inline-flex items-center gap-2 rounded-full border border-mint/25 bg-mint/[0.06] px-3 py-1.5 text-[0.78rem] text-mint">
                  <span className="relative size-1.5 rounded-full bg-mint animate-pulse-dot" aria-hidden />
                  {profile.availability}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-[0.78rem] text-paper-dim">
                <MapPin className="size-3.5" aria-hidden />
                {profile.location}
              </span>
            </div>

            <h1
              id="hero-title"
              className="mt-7 text-balance text-[clamp(2.3rem,5vw,4.35rem)] font-medium leading-[1.02] tracking-[-0.045em]"
            >
              <span className="sr-only">
                {words.lead} {words.accent[0]} {words.tail}
              </span>
              <span aria-hidden className="rise block" style={d(60)}>
                {words.lead}
              </span>
              <span aria-hidden className="rise block" style={d(130)}>
                <RotatingWords
                  words={words.accent}
                  className="bg-gradient-to-r from-ember via-ember-soft to-ember bg-clip-text font-serif text-[1.1em] font-normal italic tracking-[-0.015em] text-transparent"
                />
              </span>
              <span aria-hidden className="rise block text-paper-dim" style={d(200)}>
                {words.tail}
              </span>
            </h1>

            <p className="rise mt-8 max-w-xl text-pretty text-[1.075rem] leading-relaxed text-paper-dim" style={d(280)}>
              {profile.summary}
            </p>

            <ul className="rise mt-6 flex flex-wrap gap-x-4 gap-y-2 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-paper-mute" style={d(340)} aria-label="Roles I'm targeting">
              {profile.roles.map((r, i) => (
                <li key={r} className="flex items-center gap-4">
                  {i > 0 && <span className="size-1 rounded-full bg-line-strong" aria-hidden />}
                  {r}
                </li>
              ))}
            </ul>

            <div className="rise mt-10 flex flex-wrap items-center gap-3" style={d(400)}>
              <ButtonLink href="#projects" icon={<ArrowRight className="size-4" aria-hidden />}>
                Explore my work
              </ButtonLink>
              <ButtonLink href={profile.resume} download variant="secondary" icon={<ArrowDownToLine className="size-4" aria-hidden />}>
                Download resume
              </ButtonLink>
              <div className="ml-1 flex items-center gap-1">
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile (opens in a new tab)"
                  className="grid size-11 place-items-center rounded-full text-paper-dim transition-colors hover:bg-tint/[0.05] hover:text-paper"
                >
                  <GithubIcon className="size-[18px]" />
                </a>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile (opens in a new tab)"
                  className="grid size-11 place-items-center rounded-full text-paper-dim transition-colors hover:bg-tint/[0.05] hover:text-paper"
                >
                  <LinkedinIcon className="size-[18px]" />
                </a>
              </div>
            </div>
          </div>

          <div className="fade-in lg:col-span-5" style={d(150)}>
            <div className="surface relative mx-auto aspect-square w-full max-w-[520px] rounded-[28px] p-5 sm:p-6 lg:max-w-none">
              <div className="mb-2 flex items-center justify-between gap-3 whitespace-nowrap font-mono text-[0.68rem] uppercase tracking-[0.14em] text-paper-mute">
                <span>MSc thesis<span className="hidden sm:inline"> · illustrative</span></span>
                <span className="text-paper-dim">SWE-bench Lite</span>
              </div>
              <div className="h-[calc(100%-1.75rem)]">
                <AgentGraph />
              </div>
            </div>
          </div>
        </div>

        {/* 10-second scan: verified facts */}
        <dl className="rise mt-20 grid grid-cols-2 border-y border-line sm:mt-24 lg:grid-cols-4" style={d(480)}>
          {highlights.map((h, i) => (
            <div
              key={h.label}
              className={`flex flex-col gap-2 py-6 pr-4 sm:py-8 ${i % 2 ? "pl-5 sm:pl-8" : ""} ${
                i > 0 ? "lg:border-l lg:border-line lg:pl-8" : ""
              } ${i % 2 ? "border-l border-line" : ""} ${i > 1 ? "border-t border-line lg:border-t-0" : ""}`}
            >
              <dt className="order-2 text-[0.82rem] leading-snug text-paper-mute">{h.label}</dt>
              <dd className="order-1 text-[clamp(1.6rem,3vw,2.3rem)] font-medium tracking-[-0.04em] text-paper">{h.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
