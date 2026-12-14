import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { publishedSlugs, getContent, isCaseStudySlug } from "@/content";
import { alternates, hasLocale, locales } from "@/lib/i18n";

export function generateStaticParams() {
  return locales.flatMap((lang) =>
    publishedSlugs.map((slug) => ({ lang, slug })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/work/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang) || !isCaseStudySlug(slug)) return {};
  const meta = getContent(lang).caseStudies[slug];
  return {
    title: meta.title,
    description: meta.description,
    alternates: alternates(lang, `/work/${slug}`),
    openGraph: {
      title: meta.title,
      description: meta.description,
      type: "article",
      modifiedTime: meta.updated,
    },
  };
}

export default function CaseStudy({
  params,
}: PageProps<"/[lang]/work/[slug]">) {
  return (
    <article className="pt-16 pb-24 md:pt-24">
      <Container className="max-w-[820px]">
        <Suspense fallback={<CaseStudySkeleton />}>
          <CaseStudyContent params={params} />
        </Suspense>
      </Container>
    </article>
  );
}

/** Shown in the shared shell until the case study for this URL has loaded. */
function CaseStudySkeleton() {
  return (
    <div aria-hidden="true" className="animate-pulse">
      <div className="h-11 w-36 rounded-full bg-line" />
      <div className="mt-10 h-4 w-40 rounded bg-line" />
      <div className="mt-4 h-12 w-3/4 rounded bg-line" />
      <div className="mt-6 h-6 w-full rounded bg-line" />
      <div className="mt-2 h-6 w-2/3 rounded bg-line" />
    </div>
  );
}

async function CaseStudyContent({
  params,
}: Pick<PageProps<"/[lang]/work/[slug]">, "params">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang) || !isCaseStudySlug(slug)) notFound();

  const { profile, caseStudies } = getContent(lang);
  const meta = caseStudies[slug];
  const { default: Body } = await import(`@/content/${lang}/work/${slug}.mdx`);
  const updatedLabel = new Intl.DateTimeFormat(
    lang === "id" ? "id-ID" : "en-GB",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    },
  ).format(new Date(meta.updated));

  return (
    <>
      <Link
        href={`/${lang}#work`}
        className="inline-flex min-h-11 items-center gap-2 text-muted underline-offset-4 hover:text-ink hover:underline"
      >
        <span aria-hidden="true">←</span> {profile.ui.backToHome}
      </Link>
      <p className="mt-10 font-mono text-sm font-medium tracking-wide text-accent-ink uppercase">
        {meta.eyebrow}
      </p>
      <h1 className="mt-3 font-display text-[2rem] leading-[1.05] font-bold tracking-tight text-balance md:text-6xl">
        {meta.title}
      </h1>
      <p className="mt-6 text-lg text-muted md:text-xl">{meta.description}</p>
      <p className="mt-4 font-mono text-sm text-muted">
        {profile.ui.updatedOn}{" "}
        <time dateTime={meta.updated}>{updatedLabel}</time>
      </p>
      {meta.site && (
        <a
          href={meta.site.href}
          target="_blank"
          rel="noopener"
          className="mt-4 inline-flex min-h-11 items-center gap-2 font-medium text-accent-ink underline decoration-2 underline-offset-4"
        >
          {meta.site.label}
          <span aria-hidden="true">↗</span>
        </a>
      )}

      <dl className="mt-10 grid gap-6 border-y border-line py-6 sm:grid-cols-3">
        {meta.facts.map((fact) => (
          <div key={fact.label}>
            <dt className="font-mono text-xs tracking-wide text-muted uppercase">
              {fact.label}
            </dt>
            <dd className="mt-1 font-medium">{fact.value}</dd>
          </div>
        ))}
      </dl>

      <div className="prose-case mt-4">
        <Body />
      </div>
    </>
  );
}
