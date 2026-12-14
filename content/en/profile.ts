import type { Profile } from "../types";

export const profile: Profile = {
  name: "James Christian Wira",
  monogram: "JW",
  meta: {
    title: "James Christian Wira · Mobile Developer (React Native)",
    description:
      "Mobile developer in Indonesia with 4+ years shipping Android and iOS apps in React Native, Flutter and SwiftUI. Currently building flight booking and the status program at Rove.",
    jobTitle: "Mobile Developer",
  },
  ui: {
    skipToContent: "Skip to content",
    primaryNav: "Primary",
    nav: {
      work: "Work",
      toolkit: "Toolkit",
      approach: "Approach",
      contact: "Contact",
    },
    language: "Language",
    switchToLanguage: "Baca dalam Bahasa Indonesia",
    themeToggle: "Toggle dark mode",
    backToHome: "Back to home",
    updatedOn: "Updated",
    imageSlot: "Screenshots coming soon",
  },
  hero: {
    label: "Mobile Developer (React Native) · 4+ years",
    location: "Based in Indonesia",
    headline:
      "I build mobile apps that feel right, from the Figma file to the store listing.",
    intro:
      "I'm James, a mobile developer who has spent the last 4+ years shipping Android and iOS apps in React Native, Flutter and SwiftUI. Right now I build flight booking and the status program at Rove, and on the side I run Bakti, a membership system for my church.",
    primaryCta: "GitHub",
    secondaryCta: "Get in touch",
    photoAlt: "James Christian Wira",
  },
  work: {
    label: "Work",
    heading: "What I'm building",
  },
  // earlier: {
  //   label: "Earlier work",
  //   heading: "Earlier projects",
  //   items: [
  //     {
  //       title: "Discord web recreation",
  //       stack: "Flutter Web",
  //       description: "The Discord web app rebuilt in Flutter Web, as an exercise in layout and theming.",
  //       href: "https://github.com/jameschristianw/flutter_discord_recreation",
  //     },
  //     {
  //       title: "Todo",
  //       stack: "SwiftUI",
  //       description: "A simple to-do app built in SwiftUI.",
  //       href: "https://github.com/jameschristianw/Todo-SwiftUI",
  //     },
  //     {
  //       title: "React Native apps",
  //       stack: "React Native",
  //       description: "Shop, meals and native-features apps covering navigation, state and device APIs.",
  //       href: "https://github.com/jameschristianw/rn-shop-app",
  //     },
  //     {
  //       title: "alkitab-data",
  //       stack: "Node.js",
  //       description: "A small Node.js script that calls an API to fetch every book of the Bible.",
  //       href: "https://github.com/jameschristianw/alkitab-data",
  //     },
  //   ],
  // },
  experience: {
    label: "Experience",
    heading: "Where I've worked",
    entries: [
      {
        dates: "Aug 2025 – now",
        role: "Mobile Developer",
        company: "Rove",
        location: "Remote",
        focus: "React Native",
      },
      {
        dates: "Jan 2024 – Aug 2025",
        role: "Mobile Developer",
        company: "Planet Surf",
        location: "Jakarta, on-site",
        focus: "Android and iOS development",
      },
      {
        dates: "2023",
        role: "Full Stack Engineer Intern",
        company: "MetaPals",
        focus: "PHP, Laravel",
      },
      {
        dates: "2022",
        role: "Apple Developer Academy",
        company: "Apple Developer Academy, Indonesia",
        location: "Indonesia",
        focus: "iOS, SwiftUI",
      },
      {
        dates: "Jun 2021 – Aug 2022",
        role: "Mobile Developer",
        company: "PT Kencana 2 Sinergi",
        location: "Tangerang",
        focus: "Android, mobile apps",
      },
      {
        dates: "2017 – 2021",
        role: "Lab staff and part-time lab assistant",
        company: "Universitas Multimedia Nusantara",
        location: "Tangerang",
        focus: "Computer lab support",
      },
      {
        dates: "2019",
        role: "Android Programmer Intern",
        company: "PT. Teknologi Kreasi Bangsa",
        focus: "Android",
      },
    ],
  },
  toolkit: {
    label: "Toolkit",
    heading: "What I work with",
    groups: [
      {
        name: "Mobile",
        items: ["React Native", "Expo", "TypeScript", "Flutter"],
      },
      {
        name: "Web & backend",
        items: ["Next.js", "React", "Go (Gin)", "Supabase"],
      },
      {
        name: "Infra",
        items: ["Cloudflare R2", "Self-hosted Supabase", "Postman"],
      },
      {
        name: "Design & AI",
        items: ["Figma", "Code Connect", "Claude Code", "Cursor"],
      },
    ],
  },
  approach: {
    label: "Approach",
    heading: "How I work",
    points: [
      {
        title: "Simple and direct",
        body: "I pick the plainest solution that does the job, and say clearly what I'm doing and why.",
      },
      {
        title: "Design-minded",
        body: "I work from Figma and match it closely, down to spacing and states, so design and build stay in sync.",
      },
      {
        title: "AI in the loop",
        body: "I use Cursor at work and Claude Code in VS Code on personal projects. Both help me move faster, and I still read and test every line before it ships.",
      },
    ],
  },
  contact: {
    label: "Contact",
    heading: "Let's talk",
    body: "Hiring for a mobile role, planning a project or curious about Bakti? Send me a message on LinkedIn.",
    cta: "Message me on LinkedIn",
    links: [
      { label: "GitHub", href: "https://github.com/jameschristianw" },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/jameschristianwira",
      },
    ],
    cvNote: "",
  },
  footer: {
    builtWith: "Built with Next.js, Tailwind CSS and Claude Code.",
    source: "View source",
  },
};
