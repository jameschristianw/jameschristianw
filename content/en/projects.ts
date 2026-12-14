import type { Project } from "../types";

export const projects: Project[] = [
  {
    slug: "rove",
    eyebrow: "Now",
    title: "Rove",
    role: "Mobile Developer · React Native + TypeScript",
    summary:
      "I build flight booking and the Rove status program in the Rove app, from flight search to tier progress.",
    bullets: [
      "Flight search, fares and checkout",
      "Seats and saved travelers",
      "Rove status page and tier progress",
      "Hotel booking and deep links",
      "UI matched closely to Figma",
    ],
    tags: ["React Native", "TypeScript", "Figma"],
    cta: "Read the case study",
    tone: "light",
  },
  {
    slug: "bakti",
    eyebrow: "Side project",
    title: "Bakti",
    role: "Solo builder · Go API, Next.js web, Flutter app",
    summary:
      "The church system for GPdI Bakti: a public site, an admin web and a mobile app on one Go API. It tracks who belongs where and who came on Sunday, and publishes services and sermons.",
    bullets: [
      "Attendance by wadah and Sunday school class",
      "Sermons, pastors and a public calendar",
      "Member profiles, ministries and visitors",
      "Birthday and age reports",
      "Image uploads to Cloudflare R2",
      "Chordbook: worship lyrics and chords",
    ],
    tags: ["Go", "Next.js", "Flutter", "Supabase", "Cloudflare R2"],
    cta: "Read the case study",
    tone: "dark",
  },
];
