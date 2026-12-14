export const locales = ["en", "id"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export const siteUrl = "https://jamescwira.com";

/** hreflang alternates for a path that exists in every locale, e.g. "" or "/work/bakti". */
export function alternates(lang: Locale, path = "") {
  return {
    canonical: `${siteUrl}/${lang}${path}`,
    languages: {
      en: `${siteUrl}/en${path}`,
      id: `${siteUrl}/id${path}`,
      "x-default": `${siteUrl}/en${path}`,
    },
  };
}
