export type Link = { label: string; href: string };

export type Project = {
  slug: "rove" | "bakti";
  /** Small mono label above the card title, e.g. "Now" or "Side project". */
  eyebrow: string;
  title: string;
  role: string;
  summary: string;
  bullets: string[];
  tags: string[];
  /** Link text for the case study page. */
  cta: string;
  /** "dark" renders the inverse card used to set Bakti apart. */
  tone: "light" | "dark";
};

export type ExperienceEntry = {
  dates: string;
  role: string;
  company: string;
  location?: string;
  focus: string;
};

export type Profile = {
  name: string;
  monogram: string;
  meta: {
    title: string;
    description: string;
    jobTitle: string;
  };
  ui: {
    skipToContent: string;
    primaryNav: string;
    nav: { work: string; toolkit: string; approach: string; contact: string };
    language: string;
    switchToLanguage: string;
    themeToggle: string;
    backToHome: string;
    updatedOn: string;
    imageSlot: string;
  };
  hero: {
    label: string;
    location: string;
    headline: string;
    intro: string;
    primaryCta: string;
    secondaryCta: string;
    photoAlt: string;
  };
  work: {
    label: string;
    heading: string;
  };
  earlier?: {
    label: string;
    heading: string;
    items: {
      title: string;
      stack: string;
      description: string;
      href: string;
    }[];
  };
  experience: {
    label: string;
    heading: string;
    entries: ExperienceEntry[];
  };
  toolkit: {
    label: string;
    heading: string;
    groups: { name: string; items: string[] }[];
  };
  approach: {
    label: string;
    heading: string;
    points: { title: string; body: string }[];
  };
  contact: {
    label: string;
    heading: string;
    body: string;
    /** Main contact link text; it points to the LinkedIn entry in links. */
    cta: string;
    links: Link[];
    cvNote: string;
  };
  footer: {
    builtWith: string;
    source: string;
  };
};

export type CaseStudyMeta = {
  title: string;
  description: string;
  eyebrow: string;
  /** ISO date (YYYY-MM-DD) the case study was last updated. */
  updated: string;
  /** The live product, linked from the case study header. */
  site?: Link;
  facts: { label: string; value: string }[];
};
