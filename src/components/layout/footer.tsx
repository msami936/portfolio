import { ArrowUp } from "lucide-react";
import { nav, profile } from "@/content/site";
import { Container } from "@/components/ui/primitives";

export function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <Container className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-paper">{profile.name}</p>
          <p className="mt-1 text-sm text-paper-mute">Software Engineer · AI Engineer · {profile.location}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-paper-mute">
            {nav.slice(1).map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="transition-colors hover:text-paper">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href="#home"
          className="group inline-flex items-center gap-2 self-start text-sm text-paper-mute transition-colors hover:text-paper sm:self-auto"
        >
          Back to top
          <span className="grid size-8 place-items-center rounded-full border border-line transition-colors group-hover:border-ember/60">
            <ArrowUp className="size-3.5 transition-transform group-hover:-translate-y-0.5" aria-hidden />
          </span>
        </a>
      </Container>
      <Container className="mt-8">
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-paper-mute/80">
          © {profile.name} · Built with Next.js, TypeScript, Tailwind CSS and Motion
        </p>
      </Container>
    </footer>
  );
}
