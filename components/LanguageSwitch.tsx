"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/lib/i18n";

const names: Record<Locale, string> = { en: "English", id: "Bahasa Indonesia" };

export function LanguageSwitch({ lang, label }: { lang: Locale; label: string }) {
  const pathname = usePathname() ?? `/${lang}`;
  const rest = pathname.replace(/^\/(en|id)(?=\/|$)/, "");

  return (
    <nav aria-label={label} className="flex items-center rounded-full border border-line p-1 font-mono text-sm">
      {locales.map((locale) =>
        locale === lang ? (
          <span
            key={locale}
            aria-current="true"
            className="grid h-9 min-w-11 place-items-center rounded-full bg-ink px-2 font-semibold text-bg uppercase"
          >
            <span className="sr-only">{names[locale]}</span>
            <span aria-hidden="true">{locale}</span>
          </span>
        ) : (
          <Link
            key={locale}
            href={`/${locale}${rest}`}
            hrefLang={locale}
            lang={locale}
            className="grid h-9 min-w-11 place-items-center rounded-full px-2 text-muted uppercase transition-colors duration-150 hover:text-ink"
          >
            <span className="sr-only">{names[locale]}</span>
            <span aria-hidden="true">{locale}</span>
          </Link>
        ),
      )}
    </nav>
  );
}
