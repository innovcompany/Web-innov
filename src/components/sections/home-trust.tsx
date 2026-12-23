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

/** Proceso, preguntas frecuentes y quién responde: lo que da confianza antes de escribir. */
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

      <section className="border-t border-line py-20 sm:py-28">
        <JsonLd data={faqJsonLd(faq.items)} />
        <div className="shell">
          <Reveal>
            <SectionHeading eyebrow={faq.eyebrow} title={faq.title} />
          </Reveal>
          <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-start">
            <div className="flex flex-col gap-3">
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
            <aside className="tech-corners relative rounded-2xl border border-brand-yellow/20 bg-brand-yellow/[0.04] p-7">
              <p className="mono-label">{founder.eyebrow}</p>
              <p className="mt-4 text-2xl font-semibold tracking-[-0.025em] text-paper">Leandro Sposito</p>
              <p className="mt-1 text-sm text-muted">{founder.role}</p>
              <p className="mt-5 text-sm leading-relaxed text-muted">{founder.text}</p>
              {whatsapp ? (
                <ButtonLink href={whatsapp} target="_blank" rel="noopener noreferrer" variant="outline" className="mt-6">
                  {founder.cta}
                </ButtonLink>
              ) : null}
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
