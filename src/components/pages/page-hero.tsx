import { ArrowRight } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { ScrollDrift } from "@/components/motion/scroll-drift";
import { TextReveal } from "@/components/motion/text-reveal";
import { ButtonLink } from "@/components/ui/button";
import { localeHref, type Locale } from "@/lib/i18n";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  cta?: string;
  ctaHref?: string;
  locale?: Locale;
};

export function PageHero({
  eyebrow,
  title,
  description,
  cta,
  ctaHref = "/contacto",
  locale = "es",
}: PageHeroProps) {
  const ctaLabel = cta ?? (locale === "en" ? "Let's talk" : "Hablemos de tu proyecto");

  return (
    <section className="relative overflow-hidden border-b border-line pt-32 pb-20 sm:pt-36 sm:pb-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid opacity-[0.18] [mask-image:radial-gradient(ellipse_at_50%_0%,black,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[28rem] w-[66rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--color-brand-orange)_13%,transparent),transparent_64%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="scan-beam" />
      </div>

      <div className="shell relative">
        <Reveal variant="fade" immediate>
          <p className="mono-label">{eyebrow}</p>
        </Reveal>
        <ScrollDrift className="mt-6" from={16} to={-12}>
          <TextReveal
            as="h1"
            priority
            text={title}
            className="display-title w-full max-w-5xl text-balance text-[clamp(2.3rem,4.2vw,3.6rem)]"
          />
        </ScrollDrift>
        <div className="mt-8 flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
          <ScrollDrift distance={8} className="max-w-2xl">
            <Reveal variant="fade" delay={220}>
              <p className="text-[1rem] leading-relaxed text-muted sm:text-lg">
                {description}
              </p>
            </Reveal>
          </ScrollDrift>
          <ScrollDrift distance={6} className="shrink-0">
            <Reveal variant="scale" delay={320}>
              <ButtonLink href={localeHref(locale, ctaHref)}>
                {ctaLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </Reveal>
          </ScrollDrift>
        </div>
      </div>
    </section>
  );
}
