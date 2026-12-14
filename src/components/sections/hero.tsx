import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";

import { ScrollDrift } from "@/components/motion/scroll-drift";
import { HomeLanguagePicker } from "@/components/layout/home-language-picker";
import { TextReveal } from "@/components/motion/text-reveal";
import { ButtonLink } from "@/components/ui/button";
import { HeroCanvas } from "@/components/visual/hero-canvas";
import { lenguajes } from "@/content/tecnologias";
import { localeHref, type Locale } from "@/lib/i18n";

const copy = {
  es: {
    badge: "Software a medida",
    meta: "Tecnología actual · Stack a medida",
    title: [
      { text: "Software a medida," },
      { text: "sin límites.", className: "text-gradient" },
    ],
    description:
      "Trabajamos con tecnologías actuales y el stack que tu negocio realmente necesita. Si ya tenés un sistema, lo integramos y lo modernizamos sin frenar tu operación.",
    primaryCta: "Hablemos de tu proyecto",
    secondaryCta: "Ver capacidades",
    thinkAria: "Conocer cómo pensamos",
    think: "Conocé cómo pensamos",
    location: "Argentina · Proyectos remotos",
    stack: "Stack a medida",
    support: "Soporte continuo",
  },
  en: {
    badge: "Custom software",
    meta: "Current technology · Tailored stack",
    title: [
      { text: "Custom software," },
      { text: "without limits.", className: "text-gradient" },
    ],
    description:
      "We work with current technologies and the stack your business actually needs. If you already have a system, we integrate and modernize it without stopping your operation.",
    primaryCta: "Let's talk about your project",
    secondaryCta: "See capabilities",
    thinkAria: "Learn how we think",
    think: "See how we think",
    location: "Argentina · Remote projects",
    stack: "Tailored stack",
    support: "Ongoing support",
  },
  pt: {
    badge: "Software sob medida",
    meta: "Tecnologia atual · Stack sob medida",
    title: [
      { text: "Software sob medida," },
      { text: "sem limites.", className: "text-gradient" },
    ],
    description:
      "Trabalhamos com tecnologias atuais e com a stack de que seu negócio realmente precisa. Se você já tem um sistema, nós o integramos e modernizamos sem interromper sua operação.",
    primaryCta: "Vamos conversar sobre seu projeto",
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
        <div className="max-w-6xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3.5 py-1.5">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-gradient-brand"
              />
              <span className="font-mono text-[10px] tracking-[0.22em] text-muted uppercase">
                {t.badge}
              </span>
            </span>
            <span className="font-mono text-[10px] tracking-[0.18em] text-dim uppercase">
              {t.meta}
            </span>
          </div>

          <ScrollDrift className="mt-7" from={22} to={-18}>
            <TextReveal
              as="h1"
              id="hero-title"
              priority
              text={t.title}
              className="display-title text-[clamp(1.55rem,6.6vw,2.4rem)] lg:whitespace-nowrap lg:text-[clamp(2.6rem,4.3vw,3.3rem)]"
            />
          </ScrollDrift>

          <div className="mt-8 grid gap-9 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <ScrollDrift distance={9}>
              <p className="max-w-2xl text-[1.02rem] leading-relaxed text-muted sm:text-lg">
                {t.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {lenguajes.map((lenguaje) => (
                  <span
                    key={lenguaje}
                    className="rounded-full border border-line bg-black/20 px-3 py-1.5 font-mono text-[10px] tracking-[0.12em] text-white/55 uppercase transition-colors hover:border-line-strong hover:text-white/80"
                  >
                    {lenguaje}
                  </span>
                ))}
              </div>
            </ScrollDrift>

            <ScrollDrift distance={7} className="lg:pb-1">
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <ButtonLink href={localeHref(locale, "/contacto")}>
                  {t.primaryCta}
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </ButtonLink>
                <ButtonLink
                  href={localeHref(locale, "/servicios")}
                  variant="outline"
                >
                  {t.secondaryCta}
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </ButtonLink>
              </div>
            </ScrollDrift>
          </div>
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
