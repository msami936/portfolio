import { featuredProjects, moreProjects, type Project } from "@/content/site";
import { Container, Section, SectionHeader, Tag, TextLink } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { ProjectVisual, SvgDefs } from "@/components/visuals/project-visuals";

function ProjectLinks({ p }: { p: Project }) {
  if (!p.links.live && !p.links.github) return null;
  return (
    <div className="flex flex-wrap gap-5">
      {p.links.live && <TextLink href={p.links.live}>Live site</TextLink>}
      {p.links.github && <TextLink href={p.links.github}>Source on GitHub</TextLink>}
    </div>
  );
}

function Featured({ p, i }: { p: Project; i: number }) {
  const flip = i % 2 === 1;
  return (
    <article aria-labelledby={`p-${p.slug}`} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
      <Reveal className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
        <SpotlightCard className="surface group relative aspect-[4/3] overflow-hidden rounded-[28px] sm:aspect-[16/10]">
          <div className="absolute inset-0 px-1 pb-1 pt-10 transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.025] sm:p-6">
            <ProjectVisual kind={p.visual} />
          </div>
          <span className="absolute left-5 top-5 font-mono text-[0.68rem] tracking-[0.14em] text-paper-mute">
            P—{String(i + 1).padStart(2, "0")}
          </span>
          {p.status && (
            <span className="absolute right-5 top-5 inline-flex items-center gap-1.5 rounded-full border border-mint/25 bg-ink-950/70 px-2.5 py-1 font-mono text-[0.64rem] uppercase tracking-[0.12em] text-mint">
              <span className="size-1.5 rounded-full bg-mint animate-pulse-dot" aria-hidden />
              {p.status}
            </span>
          )}
        </SpotlightCard>
      </Reveal>

      <Reveal delay={0.08} className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
        <p className="eyebrow">{p.kicker}</p>
        <h3 id={`p-${p.slug}`} className="mt-3 text-[clamp(1.7rem,3vw,2.4rem)] font-medium leading-[1.05] tracking-[-0.035em]">
          {p.title}
        </h3>

        <dl className="mt-6 space-y-4 text-[0.95rem] leading-relaxed">
          <div>
            <dt className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-paper-mute">Problem</dt>
            <dd className="mt-1 text-paper-dim">{p.problem}</dd>
          </div>
          <div>
            <dt className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-paper-mute">Solution & architecture</dt>
            <dd className="mt-1 text-paper-dim">{p.solution}</dd>
          </div>
          <div>
            <dt className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-paper-mute">My contribution</dt>
            <dd className="mt-1 text-paper">{p.contribution}</dd>
          </div>
        </dl>

        {p.points && (
          <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Highlights">
            {p.points.map((pt) => (
              <li key={pt}>
                <Tag tone="ember">{pt}</Tag>
              </li>
            ))}
          </ul>
        )}

        <p className="mt-6 border-t border-line pt-5 font-mono text-[0.72rem] leading-relaxed tracking-wide text-paper-mute">
          {p.stack.join("  ·  ")}
        </p>

        <div className="mt-5">
          <ProjectLinks p={p} />
        </div>
      </Reveal>
    </article>
  );
}

function Compact({ p, i }: { p: Project; i: number }) {
  return (
    <li>
      <Reveal delay={(i % 3) * 0.06} className="h-full">
        <SpotlightCard className="surface group flex h-full flex-col overflow-hidden rounded-3xl">
          <div className="relative aspect-[2/1] border-b border-line bg-ink-950/40 transition-colors duration-500 group-hover:bg-ink-950/10">
            <div className="absolute inset-0 transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]">
              <ProjectVisual kind={p.visual} />
            </div>
          </div>
          <article aria-labelledby={`p-${p.slug}`} className="flex flex-1 flex-col p-6">
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.12em] text-paper-mute">{p.kicker}</p>
            <h4 id={`p-${p.slug}`} className="mt-2 text-lg font-medium tracking-tight">
              {p.title}
            </h4>
            <p className="mt-3 text-sm leading-relaxed text-paper-mute">{p.problem}</p>
            <p className="mt-3 text-sm leading-relaxed text-paper-dim">{p.solution}</p>
            <p className="mt-3 text-sm text-paper">
              <span className="text-paper-mute">Role: </span>
              {p.contribution}
            </p>
            <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technology stack">
              {p.stack.map((s) => (
                <li key={s}>
                  <Tag>{s}</Tag>
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-6">
              <ProjectLinks p={p} />
            </div>
          </article>
        </SpotlightCard>
      </Reveal>
    </li>
  );
}

export function Projects() {
  return (
    <Section id="projects" labelledBy="projects-title">
      <SvgDefs />
      <Container>
        <SectionHeader
          index="04"
          label="Selected work"
          id="projects-title"
          title="Systems I've designed and built,"
          accent="from research to production."
          intro="Three deep dives into AI engineering work, followed by full-stack, DevOps and machine learning projects. Diagrams show how each system actually works."
        />

        <div className="space-y-24 sm:space-y-32">
          {featuredProjects.map((p, i) => (
            <Featured key={p.slug} p={p} i={i} />
          ))}
        </div>

        <div className="mt-28 sm:mt-36">
          <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
            <h3 className="text-2xl font-medium tracking-[-0.03em]">
              More engineering <span className="font-serif italic text-paper-dim">work</span>
            </h3>
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-paper-mute">Full-stack · DevOps · ML</p>
          </Reveal>
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {moreProjects.map((p, i) => (
              <Compact key={p.slug} p={p} i={i} />
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
