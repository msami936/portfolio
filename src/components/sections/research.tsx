import { FileText, GraduationCap } from "lucide-react";
import { education, research } from "@/content/site";
import { Container, Section, SectionHeader, Tag, TextLink } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";

export function Research() {
  const t = research.thesis;
  return (
    <Section id="research" labelledBy="research-title" className="overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-40 -z-10 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(143_179_255/0.07),transparent)] blur-2xl" />
      <Container>
        <SectionHeader
          index="05"
          label="Research & academia"
          id="research-title"
          title="Studying how AI agents"
          accent="should work together."
          intro="My research sits between software engineering and AI: how multi-agent LLM systems coordinate on real code, and how to evaluate them fairly."
        />

        {/* Thesis panel */}
        <Reveal>
          <article aria-labelledby="thesis-title" className="surface overflow-hidden rounded-[28px]">
            <div className="grid lg:grid-cols-12">
              <div className="border-b border-line p-7 sm:p-10 lg:col-span-7 lg:border-b-0 lg:border-r">
                <div className="flex flex-wrap items-center gap-2">
                  <Tag tone="ember">MSc thesis</Tag>
                  <Tag>{t.status}</Tag>
                </div>
                <h3 id="thesis-title" className="mt-6 text-[clamp(1.5rem,2.6vw,2.1rem)] font-medium leading-tight tracking-[-0.03em]">
                  {t.title}
                </h3>
                <p className="mt-2 text-paper-dim">{t.group}</p>
                <figure className="mt-10">
                  <p className="eyebrow">Research question</p>
                  <blockquote className="mt-3 border-l-2 border-ember/60 pl-5 font-serif text-[clamp(1.35rem,2.3vw,1.8rem)] italic leading-snug text-paper">
                    {t.question}
                  </blockquote>
                </figure>
                <div className="mt-10">
                  <p className="eyebrow">Within the group&apos;s initiatives</p>
                  <ul className="mt-3 space-y-1.5 text-sm text-paper-dim">
                    {t.initiatives.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <dl className="grid grid-cols-2 lg:col-span-5 lg:grid-cols-1">
                {t.method.map((m, i) => (
                  <div
                    key={m.label}
                    className={`flex flex-col justify-center gap-1.5 p-7 sm:px-10 ${i > 0 ? "lg:border-t" : ""} ${
                      i % 2 ? "border-l lg:border-l-0" : ""
                    } ${i > 1 ? "border-t" : ""} border-line`}
                  >
                    <dt className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-paper-mute">{m.label}</dt>
                    <dd className="text-[1.05rem] tracking-tight text-paper sm:text-lg">{m.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </article>
        </Reveal>

        {/* Themes */}
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {research.themes.map((th, i) => (
            <li key={th.title}>
              <Reveal delay={i * 0.06} className="h-full">
                <SpotlightCard className="surface h-full rounded-3xl p-6">
                  <p className="font-mono text-[0.68rem] tracking-[0.14em] text-signal">R{i + 1}</p>
                  <h3 className="mt-4 font-medium tracking-tight">{th.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-paper-mute">{th.body}</p>
                </SpotlightCard>
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="mt-20 grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Education */}
          <div className="lg:col-span-7">
            <Reveal>
              <h3 className="eyebrow flex items-center gap-2">
                <GraduationCap className="size-4" aria-hidden /> Education
              </h3>
            </Reveal>
            <ol className="mt-6 divide-y divide-line border-y border-line">
              {education.map((e) => (
                <li key={e.degree} className="py-7">
                  <Reveal>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                      <p className="text-lg font-medium tracking-tight">{e.degree}</p>
                      <p className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-paper-mute">{e.period}</p>
                    </div>
                    <p className="mt-1 text-paper-dim">{e.school}</p>
                    <p className="mt-3 text-sm text-paper-mute">{e.detail}</p>
                    {e.coursework.length > 0 && (
                      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Relevant coursework">
                        {e.coursework.map((c) => (
                          <li key={c}>
                            <Tag>{c}</Tag>
                          </li>
                        ))}
                      </ul>
                    )}
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>

          {/* Publications */}
          <div className="lg:col-span-5">
            <Reveal>
              <h3 className="eyebrow flex items-center gap-2">
                <FileText className="size-4" aria-hidden /> Publications & reports
              </h3>
            </Reveal>
            <Reveal delay={0.06} className="mt-6">
              {research.publications.length > 0 ? (
                <ul className="divide-y divide-line border-y border-line">
                  {research.publications.map((p) => (
                    <li key={p.title} className="py-5">
                      <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-paper-mute">
                        {p.type} · {p.venue} · {p.year}
                      </p>
                      <p className="mt-1.5 font-medium">{p.title}</p>
                      {p.href && (
                        <div className="mt-2">
                          <TextLink href={p.href}>Read</TextLink>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="rounded-3xl border border-dashed border-line-strong p-7">
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-ember-soft">Forthcoming</p>
                  <p className="mt-3 font-medium tracking-tight">MSc thesis: AI Agents for Software Engineering</p>
                  <p className="mt-1 text-sm text-paper-mute">University of Helsinki · expected December 2026</p>
                  <p className="mt-6 text-sm leading-relaxed text-paper-dim">
                    Papers, technical reports and collaborations will be listed here as they are published. Interested in
                    the work in progress? <a href="#contact" className="text-paper underline decoration-line-strong underline-offset-4 hover:decoration-ember">Get in touch.</a>
                  </p>
                </div>
              )}
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
