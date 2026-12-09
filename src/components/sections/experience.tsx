import { experience } from "@/content/site";
import { Container, Section, SectionHeader } from "@/components/ui/primitives";
import { ExperienceItem } from "./experience-item";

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
            <ExperienceItem key={r.company + r.period} role={r} index={i} last={i === experience.length - 1} />
          ))}
        </ol>
      </Container>
    </Section>
  );
}
