import type { Project } from "../types";

export const projects: Project[] = [
  {
    slug: "rove",
    eyebrow: "Sekarang",
    title: "rove",
    role: "Mobile Developer · React Native + TypeScript",
    summary:
      "Saya membangun fitur pemesanan hotel di aplikasi rove, dari hasil pencarian sampai pemesanan terkonfirmasi.",
    bullets: [
      "Alur pemesanan hotel dari awal sampai akhir",
      "Checkout bayar di hotel",
      "Tampilan harga per malam",
      "Benefit status tier",
      "Deep link ke dalam aplikasi",
      "UI yang mengikuti Figma dengan teliti",
    ],
    tags: ["React Native", "TypeScript", "Figma"],
    cta: "Baca studi kasus",
    tone: "light",
  },
  {
    slug: "bakti",
    eyebrow: "Proyek sampingan",
    title: "Bakti",
    role: "Dibangun sendiri · Go API, web Next.js, aplikasi Flutter",
    summary:
      "Sistem gereja untuk GPdI Bakti: situs publik, web admin, dan aplikasi mobile di atas satu Go API. Mencatat siapa di wadah mana dan siapa yang hadir hari Minggu, serta menerbitkan ibadah dan khotbah.",
    bullets: [
      "Kehadiran per wadah dan kelas sekolah Minggu",
      "Khotbah, daftar pendeta, dan kalender publik",
      "Profil anggota, pelayanan, dan simpatisan",
      "Laporan ulang tahun dan usia",
      "Unggah foto ke Cloudflare R2",
      "Chordbook: lirik dan chord pujian",
    ],
    tags: ["Go", "Next.js", "Flutter", "Supabase", "Cloudflare R2"],
    cta: "Baca studi kasus",
    tone: "dark",
  },
];
