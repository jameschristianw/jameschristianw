import type { Locale } from "@/lib/i18n";
import { profile as enProfile } from "./en/profile";
import { projects as enProjects } from "./en/projects";
import { caseStudies as enCaseStudies } from "./en/work/meta";
import { profile as idProfile } from "./id/profile";
import { projects as idProjects } from "./id/projects";
import { caseStudies as idCaseStudies } from "./id/work/meta";

const content = {
  en: { profile: enProfile, projects: enProjects, caseStudies: enCaseStudies },
  id: { profile: idProfile, projects: idProjects, caseStudies: idCaseStudies },
};

export const caseStudySlugs = ["rove", "bakti"] as const;
export type CaseStudySlug = (typeof caseStudySlugs)[number];

export const isCaseStudySlug = (value: string): value is CaseStudySlug =>
  (caseStudySlugs as readonly string[]).includes(value);

export const getContent = (lang: Locale) => content[lang];
