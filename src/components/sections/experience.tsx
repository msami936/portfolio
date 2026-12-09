import { experience } from "@/content/site";
import { Container, Section, SectionHeader, Tag } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";

export function Experience() {
  return (
    <Section id="experience" labelledBy="experience-title">
      <Container>
        <SectionHeader
          index="03"
          label="Experience"
          id="experience-title"
          title="Two years shipping production software,"
          accent="then research."
          intro="Full-time roles across government, agency and product teams, owning features from requirements through release and support."
        />

        <ol className="relative">
          {experience.map((r, i) => (
            <li key={r.company + r.period} className="group relative grid gap-3 md:grid-cols-12 md:gap-8">
              <Reveal className="md:col-span-3 md:pt-1.5">
                <p className="font-mono text-[0.72rem] uppercase tracking-[0.12em] md:sticky md:top-28">
                  <time className={`block ${i === 0 ? "text-ember-soft" : "text-paper-dim"}`}>{r.period}</time>
                  <span className="mt-1 block text-paper-mute">{r.type}</span>
                </p>
              </Reveal>
              <div className="relative pb-14 pl-9 sm:pb-16 md:col-span-9 md:pl-10">
                <span
                  aria-hidden
                  className={`absolute left-0 top-0 h-full w-px ${i === 0 ? "bg-gradient-to-b from-ember/70 to-line-strong" : i === experience.length - 1 ? "bg-gradient-to-b from-line-strong to-transparent" : "bg-line-strong"}`}
                />
                <span
                  aria-hidden
                  className={`absolute -left-[5px] top-2.5 size-[11px] rounded-full border transition-colors duration-500 ${
                    i === 0 ? "border-ember bg-ember animate-pulse-dot" : "border-line-strong bg-ink-950 group-hover:border-ember"
                  }`}
                />
                <Reveal delay={0.05}>
                  <h3 className="text-[1.35rem] font-medium leading-snug tracking-[-0.02em] sm:text-[1.5rem]">{r.title}</h3>
                  <p className="mt-1 text-paper-dim">{r.company}</p>
                  <p className="mt-4 text-sm text-paper-mute">{r.summary}</p>
                  <ul className="mt-4 max-w-3xl space-y-2.5 text-[0.95rem] leading-relaxed text-paper-dim">
                    {r.bullets.map((b) => (
                      <li key={b} className="relative pl-5">
                        <span aria-hidden className="absolute left-0 top-[0.75em] h-px w-2.5 bg-paper-mute transition-colors duration-500 group-hover:bg-ember" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies used">
                    {r.stack.map((s) => (
                      <li key={s}>
                        <Tag>{s}</Tag>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
