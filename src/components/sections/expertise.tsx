import { BrainCircuit, Database, LayoutTemplate, Server, Wrench, type LucideIcon } from "lucide-react";
import { skillGroups } from "@/content/site";
import { Container, Section, SectionHeader } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const icons: Record<string, LucideIcon> = {
  frontend: LayoutTemplate,
  backend: Server,
  ai: BrainCircuit,
  infra: Database,
  tools: Wrench,
};

// Bento placement: AI is the widest tile, as it is the differentiator.
const spans: Record<string, string> = {
  ai: "md:col-span-4 md:row-span-1",
  frontend: "md:col-span-2",
  backend: "md:col-span-3",
  infra: "md:col-span-3",
  tools: "md:col-span-6",
};

export function Expertise() {
  return (
    <Section id="expertise" labelledBy="expertise-title" className="pt-8 sm:pt-12">
      <Container>
        <SectionHeader
          index="02"
          label="Technical expertise"
          id="expertise-title"
          title="Tools I've shipped with,"
          accent="not just listed."
          intro="Every technology below appears in production work, coursework I completed, or a project on this page. Each group notes where."
        />

        <ul className="grid gap-3 md:grid-cols-6">
          {skillGroups
            .slice()
            .sort((a, b) => ["ai", "frontend", "backend", "infra", "tools"].indexOf(a.id) - ["ai", "frontend", "backend", "infra", "tools"].indexOf(b.id))
            .map((g, i) => {
              const Icon = icons[g.id] ?? Wrench;
              const featured = g.id === "ai";
              return (
                <li key={g.id} className={spans[g.id]}>
                  <Reveal delay={i * 0.06} className="h-full">
                    <SpotlightCard className="surface group flex h-full flex-col rounded-3xl p-6 sm:p-7">
                      <div className="flex items-start justify-between gap-4">
                        <span
                          className={`grid size-11 place-items-center rounded-2xl border transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-rotate-6 group-hover:scale-105 ${
                            featured ? "border-ember/30 bg-ember/10 text-ember" : "border-line-strong bg-ink-800 text-paper-dim"
                          }`}
                        >
                          <Icon className="size-5" strokeWidth={1.6} aria-hidden />
                        </span>
                        {featured && (
                          <span className="rounded-full border border-ember/30 px-2.5 py-1 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-ember-soft">
                            Research focus
                          </span>
                        )}
                      </div>
                      <h3 className="mt-6 text-lg font-medium tracking-tight">{g.title}</h3>
                      <p className="mt-1 text-sm text-paper-mute">{g.blurb}</p>
                      <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={`${g.title} technologies`}>
                        {g.skills.map((s) => (
                          <li
                            key={s}
                            className="rounded-lg border border-line bg-white/[0.02] px-2.5 py-1.5 text-[0.8rem] text-paper-dim transition-colors duration-300 group-hover:border-line-strong group-hover:text-paper"
                          >
                            {s}
                          </li>
                        ))}
                      </ul>
                      <p className="mt-auto pt-6 font-mono text-[0.68rem] leading-relaxed tracking-wide text-paper-mute">
                        <span className="text-paper-dim">Used in →</span> {g.evidence}
                      </p>
                    </SpotlightCard>
                  </Reveal>
                </li>
              );
            })}
        </ul>
      </Container>
    </Section>
  );
}
