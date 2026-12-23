import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";

import { HomeLanguagePicker } from "@/components/layout/home-language-picker";
import { TextReveal } from "@/components/motion/text-reveal";
import { ButtonLink } from "@/components/ui/button";
import { PainFinder } from "@/components/sections/pain-finder";
import { HeroCanvas } from "@/components/visual/hero-canvas";
import { localeHref, type Locale } from "@/lib/i18n";

const copy = {
  es: {
    badge: "Sistemas y automatizaciones a medida",
    title: [
      { text: "Recuperá el tiempo" },
      { text: "que tu negocio pierde.", className: "text-gradient" },
    ],
    description:
      "Creamos sistemas, automatizaciones y sitios web a medida para empresas. La tecnología se adapta a cómo trabajás, no al revés. Y si ya tenés un sistema, lo integramos y lo modernizamos sin frenar tu operación.",
    primaryCta: "Contanos tu proyecto",
    secondaryCta: "Ver video",
    thinkAria: "Conocer cómo pensamos",
    think: "Conocé cómo pensamos",
    location: "Argentina · Proyectos remotos",
    stack: "Stack a medida",
    support: "Soporte continuo",
  },
  en: {
    badge: "Custom systems and automation",
    title: [
      { text: "Win back the time" },
      { text: "your business loses.", className: "text-gradient" },
    ],
    description:
      "We build custom systems, automations and websites for companies. Technology adapts to how you work, not the other way around. And if you already have a system, we integrate and modernize it without stopping your operation.",
    primaryCta: "Tell us about your project",
    secondaryCta: "See capabilities",
    thinkAria: "Learn how we think",
    think: "See how we think",
    location: "Argentina · Remote projects",
    stack: "Tailored stack",
    support: "Ongoing support",
  },
  pt: {
    badge: "Sistemas e automações sob medida",
    title: [
      { text: "Recupere o tempo" },
      { text: "que seu negócio perde.", className: "text-gradient" },
    ],
    description:
      "Criamos sistemas, automações e sites sob medida para empresas. A tecnologia se adapta ao seu trabalho, não o contrário. E se você já tem um sistema, nós o integramos e modernizamos sem parar sua operação.",
    primaryCta: "Conte-nos seu projeto",
    secondaryCta: "Conheça nossas capacidades",
    thinkAria: "Saiba como pensamos",
    think: "Saiba como pensamos",
    location: "Argentina · Projetos remotos",
    stack: "Stack sob medida",
    support: "Suporte contínuo",
  },
} as const;

type HeroProps = {
  locale?: Locale;
};

export function Hero({ locale = "es" }: HeroProps) {
  const t = copy[locale];

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-28 pb-8 sm:pt-32 lg:pt-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid opacity-[0.22] [mask-image:radial-gradient(ellipse_at_50%_35%,black_10%,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[34rem] w-[70rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(229,139,53,0.16),transparent_62%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-40 h-[26rem] w-[26rem] animate-drift rounded-full bg-[radial-gradient(circle,rgba(201,35,40,0.14),transparent_65%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="scan-beam" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_50%_40%,black_5%,transparent_70%)]"
      >
        <div className="absolute inset-0 opacity-70">
          <HeroCanvas />
        </div>
      </div>

      <div className="shell relative flex flex-1 flex-col justify-center">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-14">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3.5 py-1.5">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gradient-brand" />
              <span className="font-mono text-[10px] tracking-[0.22em] text-muted uppercase">
                {t.badge}
              </span>
            </span>

            <TextReveal
              as="h1"
              id="hero-title"
              priority
              text={t.title}
              className="display-title mt-7 text-[clamp(2.2rem,8vw,3rem)] lg:text-[clamp(2.8rem,4.4vw,4rem)]"
            />

            <p className="mt-7 max-w-xl text-[1.02rem] leading-relaxed text-muted sm:text-lg">
              {t.description}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={localeHref(locale, "/contacto")}>
                {t.primaryCta}
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </ButtonLink>
              {/* El video solo existe en español. */}
              <ButtonLink
                href={locale === "es" ? "#video" : localeHref(locale, "/servicios")}
                variant="outline"
              >
                {t.secondaryCta}
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </ButtonLink>
            </div>
          </div>

          <PainFinder locale={locale} />
        </div>
      </div>

      <div className="shell relative mt-10">
        <div className="flex flex-col gap-5 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <a
            href={localeHref(locale, "/empresa")}
            aria-label={t.thinkAria}
            className="group inline-flex items-center gap-3"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-colors group-hover:border-line-strong group-hover:text-paper">
              <ArrowDown
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </span>
            <span className="font-mono text-[10px] tracking-[0.2em] text-dim uppercase transition-colors group-hover:text-muted">
              {t.think}
            </span>
          </a>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[10px] tracking-[0.16em] text-dim uppercase">
            <span className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className="h-1 w-1 animate-pulse-soft rounded-full bg-brand-yellow"
              />
              {t.location}
            </span>
            <span>{t.stack}</span>
            <span>{t.support}</span>
          </div>
        </div>
        <div className="mt-4 flex justify-end">
          <HomeLanguagePicker locale={locale} />
        </div>
      </div>
    </section>
  );
}
