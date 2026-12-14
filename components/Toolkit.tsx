import type { Profile } from "@/content/types";
import { Chip } from "./Chip";
import { Container } from "./Container";
import { SectionLabel } from "./SectionLabel";

export function Toolkit({ toolkit }: { toolkit: Profile["toolkit"] }) {
  return (
    <section id="toolkit" aria-labelledby="toolkit-title" className="py-12 md:py-14">
      <Container>
        <SectionLabel>{toolkit.label}</SectionLabel>
        <h2 id="toolkit-title" className="mt-3 font-display text-4xl font-bold tracking-tight">
          {toolkit.heading}
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {toolkit.groups.map((group) => (
            <div key={group.name} className="reveal rounded-[var(--radius-card)] border border-line bg-card p-6">
              <h3 className="font-display text-lg font-semibold">{group.name}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <Chip key={item}>{item}</Chip>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
