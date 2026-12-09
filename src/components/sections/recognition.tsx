import { Award, Trophy } from "lucide-react";
import { certifications, community, hackathons } from "@/content/site";
import { Container, Section, SectionHeader } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { ArrowUpRight } from "lucide-react";

export function Recognition() {
  return (
    <Section id="recognition" labelledBy="recognition-title" className="pt-8 sm:pt-12">
      <Container>
        <SectionHeader
          index="06"
          label="Hackathons & certifications"
          id="recognition-title"
          title="Building under pressure,"
          accent="learning on purpose."
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <h3 className="eyebrow flex items-center gap-2">
                <Trophy className="size-4" aria-hidden /> Hackathons & competitions
              </h3>
            </Reveal>
            <ul className="mt-6 space-y-3">
              {hackathons.map((h, i) => {
                const inner = (
                  <>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ember-soft">{h.event}</p>
                        <p className="mt-2 text-lg font-medium tracking-tight">{h.project}</p>
                      </div>
                      {h.href && (
                        <ArrowUpRight
                          className="size-4 shrink-0 text-paper-mute transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ember"
                          aria-hidden
                        />
                      )}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-paper-mute">{h.detail}</p>
                  </>
                );
                return (
                  <li key={h.event}>
                    <Reveal delay={i * 0.06}>
                      <SpotlightCard className="surface group rounded-2xl">
                        {h.href ? (
                          <a href={h.href} target="_blank" rel="noopener noreferrer" className="block p-6">
                            {inner}
                            <span className="sr-only">(opens in a new tab)</span>
                          </a>
                        ) : (
                          <div className="p-6">{inner}</div>
                        )}
                      </SpotlightCard>
                    </Reveal>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <Reveal>
              <h3 className="eyebrow flex items-center gap-2">
                <Award className="size-4" aria-hidden /> Certifications
              </h3>
            </Reveal>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {certifications.map((c, i) => (
                <li key={c.name}>
                  <Reveal delay={i * 0.04} className="flex items-baseline justify-between gap-6 py-4">
                    <div>
                      <p className="text-[0.95rem] text-paper">{c.name}</p>
                      <p className="mt-0.5 text-sm text-paper-mute">{c.issuer}</p>
                    </div>
                    <p className="shrink-0 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-paper-mute">{c.date}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export function Community() {
  return (
    <Section id="community" labelledBy="community-title" className="pt-0 sm:pt-4">
      <Container>
        <Reveal className="grid gap-8 border-t border-line pt-14 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="eyebrow flex items-center gap-3">
              <span className="text-ember">07</span>
              <span className="h-px w-8 bg-line-strong" aria-hidden />
              Beyond engineering
            </p>
          </div>
          <div className="md:col-span-9">
            <h2 id="community-title" className="text-2xl font-medium tracking-[-0.03em] sm:text-3xl">
              Part of the University of Helsinki <span className="font-serif italic text-paper-dim">community.</span>
            </h2>
            <ul className="mt-8 grid gap-6 sm:grid-cols-3">
              {community.map((c) => (
                <li key={c.role} className="border-l border-line pl-5">
                  <p className="font-medium tracking-tight">{c.role}</p>
                  <p className="mt-0.5 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-paper-mute">{c.org}</p>
                  <p className="mt-3 text-sm leading-relaxed text-paper-mute">{c.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
