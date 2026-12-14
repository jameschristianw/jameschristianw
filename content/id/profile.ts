import type { Profile } from "../types";

export const profile: Profile = {
  name: "James Christian Wira",
  monogram: "JW",
  meta: {
    title: "James Christian Wira · Mobile Developer (React Native)",
    description:
      "Mobile developer di Indonesia dengan pengalaman 4+ tahun membangun aplikasi Android dan iOS dengan React Native, Flutter, dan SwiftUI. Saat ini membangun fitur pemesanan hotel di Rove.",
    jobTitle: "Mobile Developer (React Native)",
  },
  ui: {
    skipToContent: "Langsung ke konten",
    primaryNav: "Utama",
    nav: { work: "Karya", toolkit: "Keahlian", approach: "Cara kerja", contact: "Kontak" },
    language: "Bahasa",
    switchToLanguage: "Read in English",
    themeToggle: "Ganti mode gelap",
    backToHome: "Kembali ke beranda",
    updatedOn: "Diperbarui",
    imageSlot: "Tangkapan layar segera hadir",
  },
  hero: {
    label: "Mobile Developer (React Native) · 4+ tahun",
    location: "Berbasis di Indonesia",
    headline: "Saya membangun aplikasi mobile yang terasa pas, dari file Figma sampai rilis di store.",
    intro:
      "Saya James, mobile developer yang selama 4+ tahun terakhir merilis aplikasi Android dan iOS dengan React Native, Flutter, dan SwiftUI. Saat ini saya membangun fitur pemesanan hotel di Rove, dan di luar itu saya mengelola Bakti, sistem keanggotaan untuk gereja saya.",
    primaryCta: "GitHub",
    secondaryCta: "Hubungi saya",
    photoAlt: "James Christian Wira",
  },
  work: {
    label: "Karya",
    heading: "Yang sedang saya bangun",
  },
  earlier: {
    label: "Karya sebelumnya",
    heading: "Proyek sebelumnya",
    items: [
      {
        title: "Discord web recreation",
        stack: "Flutter Web",
        description: "Aplikasi web Discord yang dibuat ulang dengan Flutter Web, sebagai latihan layout dan tema.",
        href: "https://github.com/jameschristianw/flutter_discord_recreation",
      },
      {
        title: "Todo",
        stack: "SwiftUI",
        description: "Aplikasi to-do sederhana yang dibuat dengan SwiftUI.",
        href: "https://github.com/jameschristianw/Todo-SwiftUI",
      },
      {
        title: "Aplikasi React Native",
        stack: "React Native",
        description: "Aplikasi toko, resep makanan, dan fitur native untuk belajar navigasi, state, dan API perangkat.",
        href: "https://github.com/jameschristianw/rn-shop-app",
      },
      {
        title: "alkitab-data",
        stack: "Node.js",
        description: "Script Node.js kecil yang memanggil API untuk mengambil semua kitab dalam Alkitab.",
        href: "https://github.com/jameschristianw/alkitab-data",
      },
    ],
  },
  experience: {
    label: "Pengalaman",
    heading: "Tempat saya bekerja",
    entries: [
      {
        dates: "Agu 2025 – sekarang",
        role: "Mobile Developer",
        company: "Rove",
        location: "Remote",
        focus: "React Native",
      },
      {
        dates: "Jan 2024 – Agu 2025",
        role: "Mobile Developer",
        company: "Planet Surf",
        location: "Jakarta, on-site",
        focus: "Pengembangan Android dan iOS",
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
        dates: "Jun 2021 – Agu 2022",
        role: "Mobile Developer",
        company: "PT Kencana 2 Sinergi",
        location: "Tangerang",
        focus: "Android, aplikasi mobile",
      },
      {
        dates: "2017 – 2021",
        role: "Staf lab dan asisten laboratorium paruh waktu",
        company: "Universitas Multimedia Nusantara",
        location: "Tangerang",
        focus: "Dukungan lab komputer",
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
    label: "Keahlian",
    heading: "Alat yang saya pakai",
    groups: [
      { name: "Mobile", items: ["React Native", "Expo", "TypeScript", "Flutter", "SwiftUI"] },
      { name: "Web & backend", items: ["Next.js", "React", "Go (Gin)", "Laravel", "Supabase"] },
      { name: "Infrastruktur", items: ["Cloudflare R2", "Self-hosted Supabase", "Postman"] },
      { name: "Desain & AI", items: ["Figma", "Code Connect", "Claude Code", "Cursor"] },
    ],
  },
  approach: {
    label: "Cara kerja",
    heading: "Cara saya bekerja",
    points: [
      {
        title: "Sederhana dan lugas",
        body: "Saya memilih solusi paling sederhana yang menyelesaikan masalah, dan menjelaskan dengan jelas apa yang saya kerjakan dan alasannya.",
      },
      {
        title: "Peka desain",
        body: "Saya bekerja dari Figma dan mengikutinya dengan teliti, sampai ke jarak dan state, supaya desain dan hasil build tetap selaras.",
      },
      {
        title: "AI dalam alur kerja",
        body: "Saya memakai Cursor untuk pekerjaan dan Claude Code di VS Code untuk proyek pribadi. Keduanya membantu saya bekerja lebih cepat, dan saya tetap membaca dan menguji setiap baris sebelum dirilis.",
      },
    ],
  },
  contact: {
    label: "Kontak",
    heading: "Mari ngobrol",
    body: "Sedang mencari mobile developer, merencanakan proyek, atau ingin tahu tentang Bakti? Kirim pesan ke saya di LinkedIn.",
    cta: "Kirim pesan di LinkedIn",
    links: [
      { label: "GitHub", href: "https://github.com/jameschristianw" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/jameschristianwira" },
    ],
    cvNote: "",
  },
  footer: {
    builtWith: "Dibuat dengan Next.js, Tailwind CSS, dan Claude Code.",
    source: "Lihat kode sumber",
  },
};
