import Link from "next/link";

import { localeHref, type Locale } from "@/lib/i18n";

const languages: ReadonlyArray<{ locale: Locale; label: string }> = [
  { locale: "es", label: "Español" },
  { locale: "en", label: "English" },
  { locale: "pt", label: "Português" },
];

export function HomeLanguagePicker({ locale }: { locale: Locale }) {
  return (
    <nav
      aria-label={
        locale === "pt"
          ? "Selecionar idioma"
          : locale === "en"
            ? "Select language"
            : "Elegir idioma"
      }
      className="flex items-center gap-1 font-mono text-[9px] tracking-[0.12em] text-dim"
    >
      {languages.map((language, index) => (
        <span key={language.locale} className="inline-flex items-center gap-1">
          {index > 0 ? <span aria-hidden="true">·</span> : null}
          <Link
            href={localeHref(language.locale, "/")}
            hrefLang={language.locale}
            aria-current={language.locale === locale ? "page" : undefined}
            className={
              language.locale === locale
                ? "text-white/70"
                : "transition-colors hover:text-paper"
            }
          >
            {language.label}
          </Link>
        </span>
      ))}
    </nav>
  );
}
