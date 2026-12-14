import { notFound } from "next/navigation";
import { Approach } from "@/components/Approach";
import { Contact } from "@/components/Contact";
import { Container } from "@/components/Container";
import { EarlierWork } from "@/components/EarlierWork";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionLabel } from "@/components/SectionLabel";
import { Toolkit } from "@/components/Toolkit";
import { getContent } from "@/content";
import { hasLocale, siteUrl } from "@/lib/i18n";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { profile, projects } = getContent(lang);

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.meta.jobTitle,
    url: `${siteUrl}/${lang}`,
    address: { "@type": "PostalAddress", addressCountry: "ID" },
    knowsAbout: profile.toolkit.groups.flatMap((group) => group.items),
    sameAs: profile.contact.links.map((link) => link.href),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Hero profile={profile} />

      <section id="work" aria-labelledby="work-title" className="py-4 md:py-4">
        <Container>
          <SectionLabel>{profile.work.label}</SectionLabel>
          <h2
            id="work-title"
            className="mt-3 font-display text-4xl font-bold tracking-tight">
            {profile.work.heading}
          </h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} lang={lang} />
            ))}
          </div>
          <EarlierWork earlier={profile.earlier} />
        </Container>
      </section>

      <Experience experience={profile.experience} />
      <Toolkit toolkit={profile.toolkit} />
      <Approach approach={profile.approach} />
      {/* <Contact contact={profile.contact} /> */}
    </>
  );
}
