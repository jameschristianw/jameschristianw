import type { Profile } from "@/content/types";
import { Container } from "./Container";
import { SectionLabel } from "./SectionLabel";

export function Experience({ experience }: { experience: Profile["experience"] }) {
  return (
    <section id="experience" aria-labelledby="experience-title" className="py-12 md:py-14">
      <Container>
        <SectionLabel>{experience.label}</SectionLabel>
        <h2 id="experience-title" className="mt-3 font-display text-4xl font-bold tracking-tight">
          {experience.heading}
        </h2>
        <ol className="reveal mt-8 border-t border-line">
          {experience.entries.map((entry) => (
            <li
              key={`${entry.company}-${entry.dates}`}
              className="grid gap-1 border-b border-line py-6 md:grid-cols-[13rem_1fr_auto] md:gap-8"
            >
              <p className="font-mono text-sm text-muted md:pt-1">{entry.dates}</p>
              <div>
                <h3 className="font-display text-xl font-semibold">{entry.role}</h3>
                <p className="text-muted">
                  {entry.company}
                  {entry.location && ` · ${entry.location}`}
                </p>
              </div>
              <p className="font-mono text-sm text-accent-ink md:pt-1 md:text-right">{entry.focus}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
