import type { Profile } from "@/content/types";
import { Container } from "./Container";

export function Contact({ contact }: { contact: Profile["contact"] }) {
  const linkedin = contact.links.find((link) => link.label === "LinkedIn");
  const others = contact.links.filter((link) => link !== linkedin);

  return (
    <section id="contact" aria-labelledby="contact-title" className="py-12 md:py-14">
      <Container>
        <div className="reveal rounded-[var(--radius-card)] bg-accent p-8 text-on-accent md:p-14">
          <p className="font-mono text-sm font-medium tracking-wide uppercase">{contact.label}</p>
          <h2 id="contact-title" className="mt-3 font-display text-4xl font-bold tracking-tight md:text-5xl">
            {contact.heading}
          </h2>
          <p className="mt-4 max-w-xl text-lg">{contact.body}</p>
          {linkedin && (
            <a
              href={linkedin.href}
              target="_blank"
              rel="me noopener"
              className="mt-8 inline-flex min-h-11 items-center gap-2 font-display text-2xl font-semibold underline decoration-2 underline-offset-[6px] focus-visible:outline-on-accent md:text-4xl"
            >
              {contact.cta}
              <span aria-hidden="true">↗</span>
            </a>
          )}
          <ul className="mt-8 flex flex-wrap gap-3">
            {others.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="me noopener"
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-on-accent/50 px-6 font-medium transition-colors duration-150 hover:bg-on-accent hover:text-accent focus-visible:outline-on-accent"
                >
                  {link.label}
                  <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
          {contact.cvNote && <p className="mt-6 text-sm">{contact.cvNote}</p>}
        </div>
      </Container>
    </section>
  );
}
