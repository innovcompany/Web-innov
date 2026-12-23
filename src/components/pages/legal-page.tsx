import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import type { LegalDocument } from "@/content/legal";
import { contact } from "@/content/site";
import { localeHref, type Locale } from "@/lib/i18n";

type LegalPageProps = {
  document: LegalDocument;
  locale: Locale;
  accent?: "yellow" | "red";
  version?: string;
};

export function LegalPage({
  document,
  locale,
  accent = "yellow",
  version,
}: LegalPageProps) {
  const contactLabel = locale === "en" ? "Contact" : locale === "pt" ? "Contato" : "Contacto";
  const gradient =
    accent === "red"
      ? "bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--color-brand-red)_9%,transparent),transparent_65%)]"
      : "bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--color-brand-yellow)_8%,transparent),transparent_65%)]";

  return (
    <article className="relative overflow-hidden pt-32 pb-24 sm:pt-36">
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 left-1/2 h-[24rem] w-[60rem] -translate-x-1/2 rounded-full blur-3xl ${gradient}`}
      />

      <div className="shell relative max-w-3xl">
        <Link
          href={localeHref(locale, "/")}
          className="group inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-dim uppercase transition-colors hover:text-paper"
        >
          <ArrowLeft
            className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
          {document.back}
        </Link>

        <h1 className="mt-8 text-[clamp(2.2rem,5vw,3.4rem)] leading-tight font-semibold tracking-[-0.04em]">
          {document.title}
        </h1>
        <p className="mt-4 font-mono text-[10px] tracking-[0.16em] text-dim uppercase">
          {document.updated}
          {version ? ` · ${document.versionLabel ?? "Versión"} ${version}` : ""}
        </p>

        <div className="prose-legal mt-10">
          {document.intro.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}

          {document.sections.map((section, index) => (
            <div key={section.heading ?? `section-${index}`}>
              {section.heading ? <h2>{section.heading}</h2> : null}
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
              {section.bullets ? (
                <ul>
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}

          {contact.email ? (
            <p>
              {contactLabel}:{" "}
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </p>
          ) : null}

          <p>{document.disclaimer}</p>
        </div>
      </div>
    </article>
  );
}
