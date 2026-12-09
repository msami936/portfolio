import { about, education } from "@/content/site";
import { Container, Section, SectionHeader } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";
import { ScrollText } from "@/components/ui/scroll-text";
import { SpotlightCard } from "@/components/ui/spotlight-card";

export function About() {
  const msc = education[0];
  const facts = [
    { k: "Studying", v: msc.degree, sub: msc.school },
    { k: "Graduating", v: "December 2026" },
    { k: "Based in", v: "Helsinki, Finland" },
    { k: "Focus", v: "LLM agents, RAG, full-stack, DevOps" },
  ];

  return (
    <Section id="about" labelledBy="about-title">
      <Container>
        <SectionHeader
          index="01"
          label="About"
          id="about-title"
          title="Production engineering experience,"
          accent="now pointed at AI systems."
        />

        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-6 md:col-start-4">
            <ScrollText
              text={about.paragraphs[0]}
              className="text-pretty text-[1.3rem] leading-relaxed text-paper sm:text-[1.5rem] sm:leading-[1.5]"
            />
            {about.paragraphs.slice(1).map((p, i) => (
              <Reveal key={i} delay={0.05}>
                <p className="mt-8 text-pretty text-[1.05rem] leading-relaxed text-paper-dim">{p}</p>
              </Reveal>
            ))}

            <ul className="mt-12 grid gap-3 sm:grid-cols-3">
              {about.principles.map((pr, i) => (
                <li key={pr.title}>
                  <Reveal delay={i * 0.1} y={28} className="h-full">
                    <SpotlightCard className="surface group relative h-full overflow-hidden rounded-2xl p-6 transition-transform duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1">
                      {/* Ember rule that sweeps across on hover */}
                      <span
                        aria-hidden
                        className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-ember via-ember-soft to-transparent transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-x-100"
                      />
                      <div className="flex items-center justify-between">
                        <p className="font-mono text-[0.68rem] tracking-[0.14em] text-ember">0{i + 1}</p>
                        <span
                          aria-hidden
                          className="size-1.5 rounded-full bg-line-strong transition-all duration-500 group-hover:scale-150 group-hover:bg-ember"
                        />
                      </div>
                      <h3 className="mt-4 text-[0.98rem] font-medium tracking-tight">{pr.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-paper-mute transition-colors duration-500 group-hover:text-paper-dim">
                        {pr.body}
                      </p>
                    </SpotlightCard>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 md:col-start-10 md:pl-6">
            <div className="relative">
            <Reveal
              aria-hidden
              y={0}
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-y-0 left-0 w-px origin-top bg-gradient-to-b from-ember/60 via-line-strong to-transparent"
            />
            <dl className="space-y-6 pl-5 text-sm">
              {facts.map((f, i) => (
                <Reveal key={f.k} delay={0.1 + i * 0.08} y={0} initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }}>
                  <dt className="eyebrow">{f.k}</dt>
                  <dd className="mt-1.5 text-paper">{f.v}</dd>
                  {f.sub && <dd className="text-paper-mute">{f.sub}</dd>}
                </Reveal>
              ))}
            </dl>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
