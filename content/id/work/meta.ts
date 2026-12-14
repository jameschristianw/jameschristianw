import type { CaseStudySlug } from "@/content";
import type { CaseStudyMeta } from "../../types";

export const caseStudies: Record<CaseStudySlug, CaseStudyMeta> = {
  rove: {
    title: "Pemesanan hotel Rove",
    description:
      "Bagaimana saya membangun alur pemesanan hotel di aplikasi Rove dengan React Native dan TypeScript.",
    eyebrow: "Studi kasus · Sekarang",
    updated: "2026-12-15",
    site: { label: "Kunjungi rove.com", href: "https://rove.com" },
    facts: [
      { label: "Peran", value: "Mobile Developer" },
      { label: "Sejak", value: "Agu 2025" },
      { label: "Stack", value: "React Native, Expo, TypeScript, TanStack Query" },
    ],
  },
  bakti: {
    title: "Bakti",
    description:
      "Sistem gereja yang saya bangun sendiri: Go API di balik situs publik, web admin, dan aplikasi Flutter.",
    eyebrow: "Studi kasus · Proyek sampingan",
    updated: "2026-12-15",
    site: { label: "Kunjungi gpdibakti.id", href: "https://gpdibakti.id" },
    facts: [
      { label: "Peran", value: "Dibangun sendiri" },
      { label: "Pengguna", value: "Admin gereja, pemimpin, guru, dan jemaat" },
      { label: "Stack", value: "Go, Next.js, Flutter, Supabase, R2" },
    ],
  },
};
