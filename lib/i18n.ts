/** Every locale that has content in /content. */
export const allLocales = ["en", "id"] as const;
export type Locale = (typeof allLocales)[number];

/** Locales the site serves. Indonesian is off until its copy is brought up to date. */
export const locales: readonly Locale[] = ["en"];
export const defaultLocale: Locale = "en";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export const siteUrl = "https://jamescwira.com";

/** hreflang alternates for a path that exists in every served locale, e.g. "" or "/work/bakti". */
export function alternates(lang: Locale, path = "") {
  return {
    canonical: `${siteUrl}/${lang}${path}`,
    languages: {
      ...Object.fromEntries(locales.map((locale) => [locale, `${siteUrl}/${locale}${path}`])),
      "x-default": `${siteUrl}/${defaultLocale}${path}`,
    },
  };
}
