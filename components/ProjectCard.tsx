import Link from "next/link";
import type { Project } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import { Chip } from "./Chip";

export function ProjectCard({ project, lang }: { project: Project; lang: Locale }) {
  const dark = project.tone === "dark";
  const surface = dark ? "bg-inverse text-inverse-ink" : "bg-card text-ink border border-line";
  const muted = dark ? "text-inverse-muted" : "text-muted";
  const accent = dark ? "text-inverse-accent" : "text-accent-ink";

  return (
    <article
      aria-labelledby={`project-${project.slug}`}
      className={`reveal flex flex-col rounded-[var(--radius-card)] p-8 md:p-10 ${surface}`}
    >
      <p className={`font-mono text-sm font-medium tracking-wide uppercase ${accent}`}>{project.eyebrow}</p>
      <h3 id={`project-${project.slug}`} className="mt-3 font-display text-3xl font-bold tracking-tight md:text-4xl">
        {project.title}
      </h3>
      <p className={`mt-2 font-mono text-sm ${muted}`}>{project.role}</p>
      <p className={`mt-5 ${muted}`}>{project.summary}</p>

      <ul className="mt-6 grid gap-x-6 gap-y-2 sm:grid-cols-2">
        {project.bullets.map((bullet) => (
          <li key={bullet} className="flex gap-3">
            <span aria-hidden="true" className={`mt-[0.7em] size-1.5 shrink-0 rounded-full ${dark ? "bg-inverse-accent" : "bg-accent"}`} />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      <ul className="mt-8 flex flex-wrap gap-2" aria-label="Stack">
        {project.tags.map((tag) => (
          <Chip key={tag} tone={project.tone}>
            {tag}
          </Chip>
        ))}
      </ul>

      <Link
        href={`/${lang}/work/${project.slug}`}
        prefetch
        className={`mt-8 inline-flex min-h-11 items-center gap-2 self-start font-medium underline decoration-2 underline-offset-4 ${accent}`}
      >
        {project.cta}
        <span className="sr-only">: {project.title}</span>
        <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}
