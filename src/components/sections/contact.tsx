import { ArrowDownToLine, ArrowUpRight, Mail } from "lucide-react";
import { profile } from "@/content/site";
import { Container, Section } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { ContactForm } from "./contact-form";

export function Contact() {
  const channels = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: <Mail className="size-4" aria-hidden />, external: false },
    { label: "LinkedIn", value: "muhammad-sami-fullstack", href: profile.links.linkedin, icon: <LinkedinIcon className="size-4" />, external: true },
    { label: "GitHub", value: "msami936", href: profile.links.github, icon: <GithubIcon className="size-4" />, external: true },
    { label: "Resume", value: "Download PDF", href: profile.resume, icon: <ArrowDownToLine className="size-4" aria-hidden />, external: false, download: true },
  ];

  return (
    <Section id="contact" labelledBy="contact-title" className="overflow-hidden pb-16 sm:pb-20">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[600px] bg-[radial-gradient(ellipse_60%_70%_at_50%_100%,rgb(255_138_76/0.12),transparent)]" />
      <Container>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="eyebrow flex items-center gap-3">
                <span className="text-ember">08</span>
                <span className="h-px w-8 bg-line-strong" aria-hidden />
                Contact
              </p>
              <h2 id="contact-title" className="mt-8 text-balance text-[clamp(2.4rem,5.4vw,4.4rem)] font-medium leading-[0.98] tracking-[-0.045em]">
                Have an interesting problem{" "}
                <span className="font-serif text-[1.08em] font-normal italic tracking-[-0.015em] text-ember-soft">to solve?</span>
              </h2>
              <p className="mt-7 max-w-md text-pretty text-[1.05rem] leading-relaxed text-paper-dim">
                I&apos;m always interested in building meaningful software, exploring intelligent systems, and collaborating with
                people working on challenging technical problems.
              </p>
              {profile.availability && (
                <p className="mt-6 inline-flex items-center gap-2 text-sm text-mint">
                  <span className="size-1.5 rounded-full bg-mint animate-pulse-dot" aria-hidden />
                  {profile.availability} · Software, Full-Stack, AI and AI Research Engineering
                </p>
              )}
            </Reveal>

            <Reveal delay={0.08}>
              <ul className="mt-12 divide-y divide-line border-y border-line">
                {channels.map((c) => (
                  <li key={c.label}>
                    <a
                      href={c.href}
                      {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      {...(c.download ? { download: true } : {})}
                      className="group flex items-center justify-between gap-4 py-4 transition-colors"
                    >
                      <span className="flex items-center gap-3 text-paper-mute transition-colors group-hover:text-paper">
                        {c.icon}
                        <span className="text-sm">{c.label}</span>
                      </span>
                      <span className="flex min-w-0 items-center gap-2 text-paper">
                        <span className="truncate text-sm sm:text-base">{c.value}</span>
                        <ArrowUpRight className="size-4 shrink-0 text-paper-mute transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ember" aria-hidden />
                      </span>
                      {c.external && <span className="sr-only">(opens in a new tab)</span>}
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.12} className="lg:col-span-6 lg:pt-24">
            <ContactForm />
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
