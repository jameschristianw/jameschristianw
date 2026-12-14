import { ImageResponse } from "next/og";
import { getContent } from "@/content";
import { hasLocale, locales } from "@/lib/i18n";

export const alt = "James Christian Wira · Mobile Developer (React Native)";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function OpengraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const { profile } = getContent(hasLocale(lang) ? lang : "en");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#F3F4F1",
          color: "#15171A",
        }}
      >
        <div
          style={{
            width: 120,
            height: 120,
            borderRadius: 32,
            background: "#2443C9",
            color: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 56,
            fontWeight: 700,
          }}
        >
          {profile.monogram}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 30, color: "#2443C9", letterSpacing: 1 }}>{profile.hero.label}</div>
          <div style={{ fontSize: 84, fontWeight: 700, marginTop: 16, lineHeight: 1.05 }}>{profile.name}</div>
          <div style={{ fontSize: 30, color: "#3D4148", marginTop: 24 }}>jamescwira.com</div>
        </div>
      </div>
    ),
    size,
  );
}
