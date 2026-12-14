import Link from "next/link";
import type { Profile } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import { Container } from "./Container";
import { Monogram } from "./Monogram";
import { ThemeToggle } from "./ThemeToggle";

export function Header({ lang, profile }: { lang: Locale; profile: Profile }) {
  const { ui } = profile;
  const links = [
    { href: `/${lang}#work`, label: ui.nav.work },
    { href: `/${lang}#toolkit`, label: ui.nav.toolkit },
    { href: `/${lang}#approach`, label: ui.nav.approach },
    { href: `/${lang}#contact`, label: ui.nav.contact },
  ];

  return (
    <header className="pt-6">
      <a
        href="#main"
        className="fixed top-3 left-3 z-50 -translate-y-24 rounded-full bg-accent px-5 py-3 font-medium text-on-accent focus:translate-y-0"
      >
        {ui.skipToContent}
      </a>
      <Container className="flex flex-wrap items-center gap-x-8 gap-y-4">
        <Link href={`/${lang}`} className="flex items-center gap-3 rounded-full font-display font-semibold">
          <Monogram text={profile.monogram} />
          <span className="hidden sm:inline">{profile.name}</span>
          <span className="sr-only sm:hidden">{profile.name}</span>
        </Link>

        <nav aria-label={ui.primaryNav} className="order-last -mx-3 w-full md:order-none md:mx-0 md:ml-auto md:w-auto">
          <ul className="flex flex-wrap gap-x-1">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex h-11 items-center rounded-full px-3 whitespace-nowrap text-muted transition-colors duration-150 hover:text-ink"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 md:ml-0">
          {/* Language switch hidden for now: <LanguageSwitch lang={lang} label={ui.language} /> */}
          <ThemeToggle label={ui.themeToggle} />
        </div>
      </Container>
    </header>
  );
}
