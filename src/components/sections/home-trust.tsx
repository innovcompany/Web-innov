import { Plus } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { ProcessExplorer } from "@/components/sections/process-explorer";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { homeCopy } from "@/content/home";
import { whatsappHref } from "@/content/site";
import type { Locale } from "@/lib/i18n";
import { faqJsonLd } from "@/lib/seo";

/** Proceso, fundador y preguntas frecuentes: lo que da confianza antes de escribir. */
export function HomeTrust({ locale }: { locale: Locale }) {
  const { process, founder, faq } = homeCopy[locale];
  const whatsapp = whatsappHref(locale);

  return (
    <>
      <section className="border-t border-line py-20 sm:py-28">
        <div className="shell">
          <Reveal>
            <SectionHeading eyebrow={process.eyebrow} title={process.title} description={process.description} />
          </Reveal>
          <ProcessExplorer locale={locale} />
        </div>
      </section>

      <section className="border-t border-line py-20 sm:py-24">
        <div className="shell">
          <Reveal>
            <figure className="mx-auto max-w-4xl text-center">
              <p className="mono-label">{founder.eyebrow}</p>
              <blockquote className="display-title mt-6 text-[clamp(1.5rem,3vw,2.5rem)] leading-tight">
                “{founder.quote}”
              </blockquote>
              <figcaption className="mt-6 text-sm text-muted">
                <span className="font-semibold text-paper">Leandro Sposito</span> · {founder.role}
              </figcaption>
              {whatsapp ? (
                <ButtonLink href={whatsapp} target="_blank" rel="noopener noreferrer" variant="outline" className="mt-7">
                  {founder.cta}
                </ButtonLink>
              ) : null}
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-line py-20 sm:py-28">
        <JsonLd data={faqJsonLd(faq.items)} />
        <div className="shell">
          <Reveal>
            <SectionHeading eyebrow={faq.eyebrow} title={faq.title} />
          </Reveal>
          <div className="mt-10 flex max-w-3xl flex-col gap-3">
            {faq.items.map((item) => (
              <details key={item.question} name="faq" className="group rounded-xl border border-line bg-white/[0.02] open:border-line-strong">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-sm font-medium text-paper [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <Plus className="h-4 w-4 shrink-0 text-brand-yellow transition-transform group-open:rotate-45" aria-hidden="true" />
                </summary>
                <p className="px-5 pb-5 text-sm leading-relaxed text-muted">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
