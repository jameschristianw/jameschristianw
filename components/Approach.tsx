import type { Profile } from "@/content/types";
import { Container } from "./Container";
import { SectionLabel } from "./SectionLabel";

export function Approach({ approach }: { approach: Profile["approach"] }) {
  return (
    <section id="approach" aria-labelledby="approach-title" className="py-12 md:py-14">
      <Container>
        <SectionLabel>{approach.label}</SectionLabel>
        <h2 id="approach-title" className="mt-3 font-display text-4xl font-bold tracking-tight">
          {approach.heading}
        </h2>
        <ol className="mt-8 grid gap-10 md:grid-cols-3 md:gap-8">
          {approach.points.map((point, index) => (
            <li key={point.title} className="reveal border-t-2 border-ink pt-6">
              <span aria-hidden="true" className="font-mono text-sm text-accent-ink">
                0{index + 1}
              </span>
              <h3 className="mt-2 font-display text-2xl font-semibold">{point.title}</h3>
              <p className="mt-3 text-muted">{point.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
