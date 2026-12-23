import { Compass, Sparkles, Target, Telescope } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { getNosotros } from "@/content/nosotros";
import type { Locale } from "@/lib/i18n";

const copy = {
  es: {
    titleLead: "Un equipo de ingeniería con mirada de ",
    titleAccent: "negocio.",
    pillars: ["Misión", "Visión", "Filosofía"],
    values: "Valores",
    valuesIntro: "Lo que sostiene cada decisión que tomamos.",
    method: "Cómo trabajamos",
    methodKicker: "Método, no improvisación",
  },
  en: {
    titleLead: "An engineering team with a business ",
    titleAccent: "perspective.",
    pillars: ["Mission", "Vision", "Philosophy"],
    values: "Values",
    valuesIntro: "What underpins every decision we make.",
    method: "How we work",
    methodKicker: "Method, not improvisation",
  },
  pt: {
    titleLead: "Uma equipe de engenharia com visão de ",
    titleAccent: "negócios.",
    pillars: ["Missão", "Visão", "Filosofia"],
    values: "Valores",
    valuesIntro: "O que sustenta cada decisão que tomamos.",
    method: "Como trabalhamos",
    methodKicker: "Método, não improvisação",
  },
} as const;

type AboutProps = {
  locale?: Locale;
};

export function About({ locale = "es" }: AboutProps) {
  const t = copy[locale];
  const nosotros = getNosotros(locale);

  const pilares = [
    { icon: Target, title: t.pillars[0], text: nosotros.mision },
    { icon: Telescope, title: t.pillars[1], text: nosotros.vision },
    { icon: Compass, title: t.pillars[2], text: nosotros.filosofia },
  ] as const;

  return (
    <section id="nosotros" className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -left-40 h-[24rem] w-[24rem] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-brand-yellow)_9%,transparent),transparent_65%)] blur-2xl"
      />

      <div className="shell relative">
        <Reveal>
          <SectionHeading
            eyebrow={nosotros.eyebrow}
            title={
              <>
                {t.titleLead}
                <span className="text-gradient">{t.titleAccent}</span>
              </>
            }
            description={nosotros.intro}
          />
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Reveal delay={120}>
              <div className="mt-8 flex items-start gap-3 rounded-xl border border-line bg-white/[0.02] p-4">
                <Sparkles
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow"
                  aria-hidden="true"
                />
                <p className="text-sm leading-relaxed text-muted">
                  {nosotros.identidad}
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={80}>
              <div className="space-y-5 text-[0.975rem] leading-relaxed text-muted">
                {nosotros.body.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {pilares.map((pilar, index) => {
                const Icon = pilar.icon;

                return (
                  <Reveal key={pilar.title} delay={120 + index * 90}>
                    <article className="group relative h-full overflow-hidden rounded-xl border border-line bg-surface/60 p-5 transition-colors duration-500 hover:border-line-strong">
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-px bg-gradient-brand opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      />
                      <Icon
                        className="h-5 w-5 text-brand-yellow"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                      <h3 className="mt-4 text-sm font-semibold tracking-tight text-paper">
                        {pilar.title}
                      </h3>
                      <p className="mt-2.5 text-[0.8275rem] leading-relaxed text-muted">
                        {pilar.text}
                      </p>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-20 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <h3 className="mono-label">{t.values}</h3>
              <p className="mt-4 max-w-xs text-lg leading-snug font-medium tracking-tight text-paper">
                {t.valuesIntro}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <ul className="grid gap-x-8 gap-y-0 sm:grid-cols-2">
              {nosotros.valores.map((valor, index) => (
                <Reveal key={valor.title} delay={index * 60}>
                  <li className="group flex gap-4 border-t border-line py-5">
                    <span className="mt-0.5 font-mono text-[10px] tracking-[0.16em] text-dim">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h4 className="flex items-center gap-2 text-sm font-medium text-paper">
                        {valor.title}
                        <span
                          aria-hidden="true"
                          className="h-px w-0 bg-gradient-brand transition-all duration-500 group-hover:w-6"
                        />
                      </h4>
                      <p className="mt-1.5 text-[0.8275rem] leading-relaxed text-muted">
                        {valor.description}
                      </p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>

        <Reveal delay={80}>
          <div className="mt-16 rounded-2xl border border-line bg-[linear-gradient(180deg,rgba(255,255,255,0.03),transparent)] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-sm font-semibold tracking-tight text-paper">
                {t.method}
              </h3>
              <span className="font-mono text-[10px] tracking-[0.18em] text-dim uppercase">
                {t.methodKicker}
              </span>
            </div>

            <ul className="mt-6 grid gap-x-8 gap-y-4 md:grid-cols-2">
              {nosotros.formaDeTrabajar.map((item, index) => (
                <li key={item} className="flex gap-3 text-[0.8275rem] leading-relaxed text-muted">
                  <span className="mt-1 font-mono text-[10px] text-brand-orange">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
