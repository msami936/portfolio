import { about, education } from "@/content/site";
import { Container, Section, SectionHeader } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";

export function About() {
  const msc = education[0];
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
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className={`text-pretty leading-relaxed ${i === 0 ? "text-[1.3rem] text-paper sm:text-[1.45rem] sm:leading-[1.5]" : "mt-6 text-[1.05rem] text-paper-dim"}`}>
                  {p}
                </p>
              </Reveal>
            ))}

            <Reveal delay={0.12} className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
              {about.principles.map((pr, i) => (
                <div key={pr.title} className="bg-ink-950 p-6">
                  <p className="font-mono text-[0.68rem] tracking-[0.14em] text-ember">0{i + 1}</p>
                  <h3 className="mt-3 text-[0.98rem] font-medium tracking-tight">{pr.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-paper-mute">{pr.body}</p>
                </div>
              ))}
            </Reveal>
          </div>

          <Reveal delay={0.1} className="md:col-span-3 md:col-start-10 md:pl-6">
            <dl className="space-y-6 border-l border-line pl-5 text-sm">
              <div>
                <dt className="eyebrow">Studying</dt>
                <dd className="mt-1.5 text-paper">{msc.degree}</dd>
                <dd className="text-paper-mute">{msc.school}</dd>
              </div>
              <div>
                <dt className="eyebrow">Graduating</dt>
                <dd className="mt-1.5 text-paper">December 2026</dd>
              </div>
              <div>
                <dt className="eyebrow">Based in</dt>
                <dd className="mt-1.5 text-paper">Helsinki, Finland</dd>
              </div>
              <div>
                <dt className="eyebrow">Focus</dt>
                <dd className="mt-1.5 text-paper">LLM agents, RAG, full-stack, DevOps</dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
