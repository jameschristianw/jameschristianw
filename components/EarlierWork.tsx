import type { Profile } from "@/content/types";
import { SectionLabel } from "./SectionLabel";

export function EarlierWork({ earlier }: { earlier?: Profile["earlier"] }) {
  if (!earlier) {
    return null;
  }

  return (
    <div className="reveal mt-12">
      <SectionLabel>{earlier.label}</SectionLabel>
      <h3 className="mt-3 font-display text-2xl font-semibold">
        {earlier.heading}
      </h3>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {earlier.items.map((item) => (
          <li key={item.title}>
            <a
              href={item.href}
              target="_blank"
              rel="noopener"
              className="group flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-card p-6 transition-colors duration-150 hover:border-ink/40">
              <span className="font-mono text-xs text-accent-ink">
                {item.stack}
              </span>
              <span className="mt-2 font-display text-lg font-semibold">
                {item.title}{" "}
                <span
                  aria-hidden="true"
                  className="text-muted group-hover:text-ink">
                  ↗
                </span>
              </span>
              <span className="mt-2 text-base text-muted">
                {item.description}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
