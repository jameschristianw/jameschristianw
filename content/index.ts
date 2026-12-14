import type { Locale } from "@/lib/i18n";
import { profile as enProfile } from "./en/profile";
import { projects as enProjects } from "./en/projects";
import { caseStudies as enCaseStudies } from "./en/work/meta";
import { profile as idProfile } from "./id/profile";
import { projects as idProjects } from "./id/projects";
import { caseStudies as idCaseStudies } from "./id/work/meta";

/** Every case study with content. */
export const caseStudySlugs = ["rove", "bakti"] as const;
export type CaseStudySlug = (typeof caseStudySlugs)[number];

/** Case studies shown on the site. Rove is hidden until Rove signs off on it. */
export const publishedSlugs: readonly CaseStudySlug[] = ["bakti"];

export const isCaseStudySlug = (value: string): value is CaseStudySlug =>
  (publishedSlugs as readonly string[]).includes(value);

const isPublished = (project: { slug: CaseStudySlug }) => publishedSlugs.includes(project.slug);

const content = {
  en: { profile: enProfile, projects: enProjects.filter(isPublished), caseStudies: enCaseStudies },
  id: { profile: idProfile, projects: idProjects.filter(isPublished), caseStudies: idCaseStudies },
};

export const getContent = (lang: Locale) => content[lang];
