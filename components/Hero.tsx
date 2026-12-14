import type { Profile } from "@/content/types";
import { Button } from "./Button";
import { Container } from "./Container";
import { Monogram } from "./Monogram";

export function Hero({ profile }: { profile: Profile }) {
  const { hero } = profile;
  const github = profile.contact.links.find((link) => link.label === "GitHub");
  const linkedin = profile.contact.links.find((link) => link.label === "LinkedIn");

  return (
    <section aria-labelledby="hero-title" className="pt-16 pb-12 md:pt-28 md:pb-16">
      <Container className="grid items-center gap-12 md:grid-cols-[1fr_auto]">
        <div className="max-w-3xl">
          <p className="font-mono text-sm font-medium tracking-wide text-accent-ink uppercase">
            {hero.label}
          </p>
          <p className="mt-2 font-mono text-sm text-muted">{hero.location}</p>
          <h1
            id="hero-title"
            className="mt-6 font-display text-[2rem] leading-[1.05] font-bold tracking-tight text-balance md:text-[2.75rem]"
          >
            {hero.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted md:text-xl">{hero.intro}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            {github && (
              <Button href={github.href} rel="me noopener" target="_blank">
                {hero.primaryCta}
                <span aria-hidden="true">↗</span>
              </Button>
            )}
            {linkedin && (
              <Button href={linkedin.href} rel="me noopener" target="_blank" variant="secondary">
                {hero.secondaryCta}
                <span aria-hidden="true">↗</span>
              </Button>
            )}
          </div>
        </div>

        {/* Photo slot: replace the monogram with next/image once there's a photo. */}
        <div
          role="img"
          aria-label={hero.photoAlt}
          className="hidden size-64 place-items-center rounded-[40px] bg-accent md:grid lg:size-80"
        >
          <Monogram text={profile.monogram} size="lg" />
        </div>
      </Container>
    </section>
  );
}
