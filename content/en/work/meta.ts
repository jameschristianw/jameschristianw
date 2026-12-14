import type { CaseStudySlug } from "@/content";
import type { CaseStudyMeta } from "../../types";

export const caseStudies: Record<CaseStudySlug, CaseStudyMeta> = {
  rove: {
    title: "Rove",
    description:
      "How I build flight booking and the Rove status program in the Rove app with React Native and TypeScript.",
    eyebrow: "Case study · Now",
    updated: "2026-12-15",
    site: { label: "Visit rove.com", href: "https://rove.com" },
    facts: [
      { label: "Role", value: "Mobile Developer" },
      { label: "Since", value: "Aug 2025" },
      { label: "Stack", value: "React Native, Expo, TypeScript, TanStack Query" },
    ],
  },
  bakti: {
    title: "Bakti",
    description:
      "A church system I build on my own: a Go API behind a public site, an admin web and a Flutter app.",
    eyebrow: "Case study · Side project",
    updated: "2026-12-15",
    site: { label: "Visit gpdibakti.id", href: "https://gpdibakti.id" },
    facts: [
      { label: "Role", value: "Solo builder" },
      { label: "Users", value: "Church admins, leaders, teachers and members" },
      { label: "Stack", value: "Go, Next.js, Flutter, Supabase, R2" },
    ],
  },
};
