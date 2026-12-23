import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { ScrollDrift } from "@/components/motion/scroll-drift";
import { TextReveal } from "@/components/motion/text-reveal";
import { ButtonLink } from "@/components/ui/button";
import { localeHref, type Locale } from "@/lib/i18n";

type PageCtaProps = {
  eyebrow?: string;
  title: string;
  description: string;
  locale?: Locale;
};

export function PageCta({
  eyebrow,
  title,
  description,
  locale = "es",
}: PageCtaProps) {
  const eyebrowLabel =
    eyebrow ??
    (locale === "en" ? "Contact" : locale === "pt" ? "Contato" : "Contacto");
  const ctaLabel =
    locale === "en"
      ? "Start a conversation"
      : locale === "pt"
        ? "Iniciar conversa"
        : "Iniciar conversación";

  return (
    <section className="relative overflow-hidden border-t border-line py-24 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[28rem] w-[66rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--color-brand-orange)_14%,transparent),transparent_65%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="scan-beam" />
      </div>
      <div className="shell relative">
        <Reveal variant="up">
          <div className="relative overflow-hidden rounded-3xl border border-line bg-white/[0.025] p-7 sm:p-10 lg:p-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-16 h-56 w-56 rounded-full bg-brand-orange/[0.08] blur-3xl"
            />
            <p className="mono-label">{eyebrowLabel}</p>
            <ScrollDrift className="mt-5" from={12} to={-10}>
              <TextReveal
                as="h2"
                text={title}
                className="display-title w-full max-w-4xl text-[clamp(2rem,3.4vw,3.4rem)]"
              />
            </ScrollDrift>
            <div className="mt-5 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
              <Reveal variant="fade" delay={180}>
                <p className="max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                  {description}
                </p>
              </Reveal>
              <Reveal variant="scale" delay={260} className="shrink-0">
                <ButtonLink href={localeHref(locale, "/contacto")}>
                  {ctaLabel}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </Reveal>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
